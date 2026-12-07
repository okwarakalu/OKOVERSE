// OKOVERSE DATA v6 - DATA ONLY. NO UI. NO feature code touches localStorage directly.
// Storage: okoverse_data_v6 + backup: okoverse_data_backup
// Master: CONFIRMED - Trust + Keys + Tasks. No Naira Escrow. No SOS. No CHIOMA now.

(function(){
  var KEY = 'okoverse_data_v6';
  var BACKUP_KEY = 'okoverse_data_backup';
  var VERSION = 6;

  // Default data - matches Master Prompt
  function defaultData(){
    return {
      version: VERSION,
      updatedAt: new Date().toISOString(),
      // Demo user - Ada Okafor from Master
      currentUserId: 'user_ada',
      users: {
        user_ada: {
          id: 'user_ada',
          name: 'Ada Okafor',
          skill: 'Plumber',
          state: 'FCT',
          lga: 'Abuja Municipal',
          area: 'Wuse 2',
          pricePerDay: 15000,
          rating: 4.8,
          verified: true,
          status: 'APPROVED', // APPROVED | PENDING | REJECTED | BANNED
          trust_100: 85, // 0-100 for ALGORITHM
          trust_display: 850, // for UI
          tier: 'Gold Elite',
          passport: 'OKO-NG-004872',
          keys: 120, // Starting balance - Master Locked
          keys_promo_expiry: null,
          availability: 'Available Now'
        }
      },
      tasks: [], // {id, type, title, ownerId, workerId, keysFee, keysLocked, status, createdAt}
      audit: [], // {at, userId, action, amount, reason, balanceAfter}
      settings: {
        keyPriceNaira: 50, // CEO final
        referralReward: 20,
        minBuyKeys: 7,
        verification: true,
        referral: true,
        keysSales: true
      },
      // Locked Task Prices - Master
      prices: {
        postVacancy: 5,
        applyJob: 1,
        sendErrand: 3,
        acceptErrand: 1,
        viralPost: 4,
        postProperty: 6,
        boostPost: 2,
        privateTask: 2,
        verifyBadge: 3,
        dispute: 1
      }
    };
  }

  // Load with backup restore
  function load(){
    try{
      var raw = localStorage.getItem(KEY);
      if(!raw){
        var d = defaultData();
        save(d);
        return d;
      }
      var data = JSON.parse(raw);
      // Migration: old version -> v6, never delete
      if(!data.version || data.version < VERSION){
        var old = JSON.parse(JSON.stringify(data));
        var fresh = defaultData();
        // Keep users, keys, tasks if they exist
        if(old.users) fresh.users = old.users;
        if(old.tasks) fresh.tasks = old.tasks;
        if(old.audit) fresh.audit = old.audit;
        fresh.version = VERSION;
        fresh.migratedFrom = old.version || 0;
        save(fresh);
        return fresh;
      }
      return data;
    }catch(e){
      // SAFE: restore backup
      try{
        var b = localStorage.getItem(BACKUP_KEY);
        if(b){ var bd = JSON.parse(b); save(bd); return bd; }
      }catch(e2){}
      var d2 = defaultData(); save(d2); return d2;
    }
  }

  function save(data){
    try{
      // Keep backup before overwrite
      var cur = localStorage.getItem(KEY);
      if(cur) localStorage.setItem(BACKUP_KEY, cur);
      data.updatedAt = new Date().toISOString();
      localStorage.setItem(KEY, JSON.stringify(data));
    }catch(e){}
  }

  var DB = load();

  function getUser(id){ return DB.users[id || DB.currentUserId]; }
  function getCurrentUser(){ return getUser(DB.currentUserId); }

  function logAudit(userId, action, amount, reason){
    var u = getUser(userId);
    DB.audit.unshift({
      at: new Date().toISOString(),
      userId: userId,
      action: action,
      amount: amount,
      reason: reason,
      balanceAfter: u ? u.keys : 0
    });
    // Keep last 500
    if(DB.audit.length > 500) DB.audit = DB.audit.slice(0,500);
  }

  // === ONE ALGORITHM - CHECK 1: USER ===
  function checkUser(userId){
    var u = getUser(userId);
    if(!u) return {ok:false, msg:'User not found'};
    if(u.status === 'BANNED') return {ok:false, msg:'Account banned. Contact Admin 4.'};
    if(u.status !== 'APPROVED') return {ok:false, msg:'Account not approved yet. Status: '+u.status};
    return {ok:true, user:u};
  }

  // === CHECK 3: TRUST ===
  function checkTrust(userId, taskType){
    var u = getUser(userId);
    var t = u.trust_100;
    var highValue = ['postProperty','sendErrand','postVacancy'].indexOf(taskType) !== -1;
    if(t < 40 && highValue) return {ok:false, msg:'Trust too low ('+t+'). Trust < 40 cannot do high-value tasks.'};
    if(t < 40) return {ok:true, warn:'Low trust - small tasks only'};
    return {ok:true};
  }

  // === CHECK 2: KEYS - DEDUCT FIRST ===
  // spendKeys(userId, amount, reason) - ONE function for ALL features
  function spendKeys(userId, amount, reason){
    var cu = checkUser(userId);
    if(!cu.ok) return cu;
    var u = cu.user;
    if(u.keys < amount) return {ok:false, msg:'Not enough Keys. You have '+u.keys+' Keys, need '+amount+'. Buy Keys in Key Shop.', needBuy:true, balance:u.keys, need:amount};
    u.keys -= amount;
    logAudit(userId, 'SPEND', -amount, reason);
    save(DB);
    return {ok:true, balance:u.keys, user:u};
  }

  function addKeys(userId, amount, reason){
    var u = getUser(userId);
    if(!u) return {ok:false, msg:'User not found'};
    u.keys += amount;
    logAudit(userId, 'CREDIT', amount, reason);
    save(DB);
    return {ok:true, balance:u.keys};
  }

  function lockKeysForTask(taskId, amount){
    // Keys already deducted via spendKeys, we just record lock in task
    var t = DB.tasks.find(function(x){return x.id===taskId});
    if(t){ t.keysLocked = amount; save(DB); }
  }

  function createTask(type, title, ownerId, keysFee, extra){
    var task = {
      id: 'task_' + Date.now(),
      type: type,
      title: title,
      ownerId: ownerId,
      workerId: null,
      keysFee: keysFee,
      keysLocked: 0,
      status: 'PENDING_ADMIN',
      createdAt: new Date().toISOString(),
      extra: extra || {}
    };
    DB.tasks.unshift(task);
    logAudit(ownerId, 'TASK_CREATE', 0, type+': '+title);
    save(DB);
    return task;
  }

  function trustChange(userId, delta, reason){
    var u = getUser(userId);
    if(!u) return;
    u.trust_100 = Math.max(0, Math.min(100, u.trust_100 + delta));
    u.trust_display = u.trust_100 * 10;
    logAudit(userId, 'TRUST', delta, reason);
    save(DB);
  }

  // Expose ONLY this - features must use this, never localStorage directly
  window.OKO_DATA = {
    DB: DB,
    getUser: getUser,
    getCurrentUser: getCurrentUser,
    checkUser: checkUser,
    checkTrust: checkTrust,
    spendKeys: spendKeys,
    addKeys: addKeys,
    createTask: createTask,
    lockKeysForTask: lockKeysForTask,
    trustChange: trustChange,
    save: function(){ save(DB); },
    resetDemo: function(){ localStorage.removeItem(KEY); location.reload(); }
  };

  console.log('[OKOVERSE DATA v6] Ready. User:', getCurrentUser().name, getCurrentUser().keys, 'Keys');
})();
