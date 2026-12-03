// HOMEPAGE TEST - FIXED per video
const ADMIN_KEY_COST = 5; // Admin sets later - kept for display only, NO popup block
let userKeys = 20;
let POSTS = [
{id:1,type:"Vacancy",title:"Plumber Needed",desc:"Fix bathroom pipes, 1 day work",state:"Lagos",lga:"Ikeja",price:"₦25,000",verified:true,poster:"Ade Johnson",viral:false},
{id:2,type:"Errand",title:"Pick Up Package",desc:"Pick up from Wuse 2, deliver to Garki",state:"Abuja",lga:"Wuse",price:"₦3,500",verified:true,poster:"Fatima Bello",viral:false},
{id:3,type:"Job",title:"I Am A Driver - Looking For Work",desc:"5 yrs experience, Abuja / Lagos",state:"Lagos",lga:"Lekki",price:"Negotiable",verified:true,poster:"Chidi Okafor",viral:false},
{id:4,type:"Product",title:"Ankara Fabric - 6 Yards",desc:"Original Ankara, nationwide delivery",state:"Kano",lga:"Kano Municipal",price:"₦12,000",verified:true,poster:"Aisha Store",viral:true},
{id:5,type:"Property",title:"2-Bedroom Flat - Lekki",desc:"Clean, water, security",state:"Lagos",lga:"Lekki",price:"₦1,200,000/yr",verified:true,poster:"Tunde Properties",viral:false},
{id:6,type:"Vacancy",title:"Sales Girl Needed",desc:"Shop in Port Harcourt, full time",state:"Rivers",lga:"PH",price:"₦60,000/mo",verified:false,poster:"Grace Shop",viral:false},
];
const USERS = ["Yusuf Musa","Ade Johnson","Fatima Bello","Chidi Okafor","Aisha Store","Tunde Properties","Grace Shop","Emeka Eze","Blessing Uche"];

function getFilter(selectId, customId){
  const s = document.getElementById(selectId).value;
  if(s === "__custom") return document.getElementById(customId).value.trim();
  return s;
}
function renderStats(){
  const c = t => POSTS.filter(p=>p.type.toLowerCase()===t.toLowerCase()).length;
  document.getElementById('statsBar').innerHTML = `<div><b>${POSTS.length}</b><span>Total Jobs</span></div><div><b>${c('Vacancy')}</b><span>Vacancies</span></div><div><b>${c('Errand')}</b><span>Errands</span></div><div><b>${c('Product')}</b><span>Products</span></div><div><b>${c('Property')}</b><span>Property</span></div>`;
}
function renderFeed(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  const st = getFilter('filterState','customState').toLowerCase();
  const lg = getFilter('filterLGA','customLGA').toLowerCase();
  const ty = getFilter('filterType','customType').toLowerCase();
  let list = [...POSTS].sort((a,b)=> (b.verified-a.verified) || (b.id-a.id))
  .filter(p => (!q || (p.title+p.desc+p.state+p.lga+p.poster).toLowerCase().includes(q)) && (!st || p.state.toLowerCase().includes(st)) && (!lg || p.lga.toLowerCase().includes(lg)) && (!ty || p.type.toLowerCase().includes(ty)));
  document.getElementById('feed').innerHTML = list.map(p=>`<div class="post"><span class="tag">${p.type.toUpperCase()} ${p.viral?'• 🔥 VIRAL BOOSTED':''}</span><h3>${p.title} ${p.verified?'✓ Verified':''}</h3><p>👤 ${p.poster} • 📍 ${p.state} - ${p.lga}</p><p>${p.desc}</p><div class="price">${p.price}</div><div class="actions"><button onclick="sharePost(${p.id})">↗ Share</button><button class="chat" onclick="openChat(${p.id})">💬 Chat</button></div></div>`).join('') || '<p style="text-align:center">No posts found. Try Customize.</p>';
}
// LIVE UPDATE - new post arrives, stats update
setInterval(()=>{
  const samples = [
    {type:"Errand",title:"New Errand - Deliver Documents",desc:"Urgent delivery in town",state:"Lagos",lga:"Ikeja",price:"₦2,000"},
    {type:"Vacancy",title:"New Vacancy - Cleaner Needed",desc:"Office cleaning, morning shift",state:"Abuja",lga:"Wuse",price:"₦40,000/mo"},
    {type:"Job",title:"New Job Seeker - Tailor",desc:"Experienced tailor looking for work",state:"Kano",lga:"Kano Municipal",price:"Negotiable"},
  ];
  const s = samples[Math.floor(Math.random()*samples.length)];
  POSTS.unshift({id:Date.now(),...s,verified:true,poster:"New User",viral:false});
  renderStats(); renderFeed();
}, 30000); // every 30s for demo - in real app this comes from Supabase
// Also update online count live
setInterval(()=>{ document.getElementById('onlineCount').textContent = 120 + Math.floor(Math.random()*15); }, 5000);

// CUSTOMIZE SHOW/HIDE + LIVE FILTER
function setupCustom(selectId, customId){
  document.getElementById(selectId).addEventListener('change', ()=>{
    const isCustom = document.getElementById(selectId).value === "__custom";
    document.getElementById(customId).classList.toggle('hidden', !isCustom);
    if(isCustom) document.getElementById(customId).focus();
    renderFeed();
  });
  document.getElementById(customId).addEventListener('input', renderFeed);
}
setupCustom('filterState','customState'); setupCustom('filterLGA','customLGA'); setupCustom('filterType','customType');
document.getElementById('searchInput').addEventListener('input', renderFeed);

// SHARE INSIDE OKOVERSE
let sharePostId = null;
window.sharePost = function(id){ sharePostId = id; document.getElementById('sharePostTitle').textContent = POSTS.find(p=>p.id===id).title; renderShareUsers(''); document.getElementById('shareModal').classList.remove('hidden'); };
function renderShareUsers(q){
  document.getElementById('shareUsers').innerHTML = USERS.filter(u=>u.toLowerCase().includes(q.toLowerCase())).map(u=>`<div class="shareUser"><span>👤 ${u}</span><button onclick="doShare('${u}')">Send</button></div>`).join('');
}
document.getElementById('shareSearch').addEventListener('input', e=> renderShareUsers(e.target.value));
window.doShare = function(user){
  const p = POSTS.find(x=>x.id===sharePostId);
  alert(`Sent to ${user} inside OKOVERSE:\n"${p.title} - ${p.price}"\nThey will see it in their OKOVERSE inbox.`);
  document.getElementById('shareModal').classList.add('hidden');
};
document.getElementById('closeShare').onclick = ()=> document.getElementById('shareModal').classList.add('hidden');

// CHAT - FULL PAGE, homepage closes
let currentChat = null, mediaStream = null, recorder = null, audioChunks = [];
window.openChat = function(id){
  const p = POSTS.find(x=>x.id===id); currentChat = p;
  document.getElementById('homePage').classList.add('hidden');
  document.getElementById('chatPage').classList.remove('hidden');
  document.getElementById('chatTitle').textContent = `Chat • ${p.poster}`;
  document.getElementById('chatSub').textContent = `${p.title} • ${p.state} - ${p.lga} • ${p.price}`;
  document.getElementById('chatMessages').innerHTML = `<div class="msg"><b>System:</b> Chat Room opened with ${p.poster}. Talk about: ${p.title} - ${p.price}</div>`;
  document.body.style.paddingBottom = '0';
};
document.getElementById('backHome').onclick = ()=>{ stopCall(); document.getElementById('chatPage').classList.add('hidden'); document.getElementById('homePage').classList.remove('hidden'); document.body.style.paddingBottom = '80px'; };
function sendMsg(html, cls='me'){ const d=document.createElement('div'); d.className='msg '+cls; d.innerHTML=html; document.getElementById('chatMessages').appendChild(d); document.getElementById('chatMessages').scrollTop = 99999; }
document.getElementById('sendText').onclick = ()=>{ const t=document.getElementById('chatText'); if(!t.value.trim()) return; sendMsg(`<b>You:</b> ${t.value}`); t.value=''; setTimeout(()=>sendMsg(`<b>${currentChat.poster}:</b> Thanks, I got your message. When can we start?`,''), 1200); };
document.getElementById('chatText').addEventListener('keydown', e=>{ if(e.key==='Enter') document.getElementById('sendText').click(); });

// AUDIO RECORD - REAL
document.getElementById('recordBtn').onclick = async ()=>{
  const btn = document.getElementById('recordBtn'); const status = document.getElementById('recordStatus');
  if(recorder && recorder.state==='recording'){ recorder.stop(); btn.textContent='🎤 Audio Record'; status.textContent=''; return; }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    recorder = new MediaRecorder(stream); audioChunks = [];
    recorder.ondataavailable = e=> audioChunks.push(e.data);
    recorder.onstop = ()=>{
      const blob = new Blob(audioChunks,{type:'audio/webm'}); const url = URL.createObjectURL(blob);
      sendMsg(`<b>You sent a voice note:</b><br><audio controls src="${url}"></audio>`); stream.getTracks().forEach(t=>t.stop());
    };
    recorder.start(); btn.textContent='⏹️ Stop Recording'; status.textContent='🔴 Recording... Tap again to stop & send.';
  }catch(err){ alert('Microphone blocked. Allow microphone permission in browser settings and try again.'); }
};
// CALLS - REAL camera/mic
async function startCall(video){
  try{
    mediaStream = await navigator.mediaDevices.getUserMedia({audio:true, video: video});
    document.getElementById('callBox').classList.remove('hidden');
    document.getElementById('localVideo').srcObject = mediaStream;
    document.getElementById('callLabel').textContent = video ? '📹 Video Call in progress...' : '📞 Audio Call in progress...';
    document.getElementById('callStatus').textContent = 'In Call';
    sendMsg(`<b>System:</b> ${video?'Video':'Audio'} call started with ${currentChat.poster}`);
  }catch(err){ alert('Camera / Mic blocked. Allow camera + microphone permission and try again.'); }
}
function stopCall(){ if(mediaStream) mediaStream.getTracks().forEach(t=>t.stop()); mediaStream=null; document.getElementById('callBox').classList.add('hidden'); document.getElementById('callStatus').textContent=''; }
document.getElementById('audioCallBtn').onclick = ()=> startCall(false);
document.getElementById('videoCallBtn').onclick = ()=> startCall(true);
document.getElementById('endCallBtn').onclick = ()=>{ stopCall(); sendMsg('<b>System:</b> Call ended.'); };

// DRAWER + THEME
const drawer=document.getElementById('drawer'), drawerBg=document.getElementById('drawerBg');
function openDrawer(){ drawer.classList.remove('hidden'); drawerBg.classList.remove('hidden'); }
function closeDrawer(){ drawer.classList.add('hidden'); drawerBg.classList.add('hidden'); }
document.getElementById('menuBtn').onclick=openDrawer; document.getElementById('closeDrawer').onclick=closeDrawer; drawerBg.onclick=closeDrawer;
function setTheme(t){ document.body.setAttribute('data-theme',t); localStorage.setItem('okoverse-theme',t); document.getElementById('lightBtn').classList.toggle('active',t==='light'); document.getElementById('darkBtn').classList.toggle('active',t==='dark'); }
document.getElementById('lightBtn').onclick=()=>setTheme('light');
document.getElementById('darkBtn').onclick=()=>setTheme('dark');
if(localStorage.getItem('okoverse-theme')) setTheme(localStorage.getItem('okoverse-theme'));

// PAGES
const pages = {
"Settings":`<h3>Account Settings</h3><p><b>Account:</b> Yusuf Musa • Verified ✓</p><p><b>Privacy:</b> <select><option>Everyone can see my posts</option><option>Verified users only</option></select></p><p><b>Language:</b> English (Only language available)</p><p><b>Notifications:</b> Always ON ✓ - Cannot be turned off, so you never miss a job.</p><p><b>Phone:</b> +234 *** *** **** <button>Change</button></p><p><b>Password:</b> •••••••• <button>Change</button></p>`,
"General Platforms":`<p>All platforms in one feed:</p><p>✅ Jobs • ✅ Vacancies • ✅ Errands<br>✅ Products • ✅ Property</p><p>Search once, see everything near you.</p>`,
"Customer Care":`<p>Talk to a real OKOVERSE support agent. Tap a button:</p>
<button class="careBtn telegram" onclick="window.open('https://t.me/OKOVERSE_support','_blank')">✈️ Telegram - @OKOVERSE_support</button>
<button class="careBtn google" onclick="window.open('https://chat.google.com/','_blank')">💬 Google Chat - Open Google Chat</button>
<button class="careBtn email" onclick="window.location.href='mailto:support@okoverse.com?subject=OKOVERSE Support'">📧 Email - support@okoverse.com</button>
<p class="small">Support replies within 24 hours.</p>`,
"About Us":`<h3>What is OKOVERSE?</h3><p>OKOVERSE is Nigeria's trusted work marketplace. <b>Work. Hustle. Get Paid.</b></p><p><b>Services:</b></p><p>1. <b>Jobs & Vacancies</b> - Find full-time, part-time and daily jobs near you.</p><p>2. <b>Errands</b> - Earn by running errands: deliveries, pick-ups, shopping.</p><p>3. <b>Products</b> - Buy and sell goods from verified sellers across Nigeria.</p><p>4. <b>Property</b> - Find houses, shops and land from verified owners.</p><p><b>Why OKOVERSE is essential:</b> Millions of Nigerians have skills but no connection to people who need them. OKOVERSE connects them directly, safely, and fast - no middleman wahala.</p><p><b>Opportunities:</b> Anyone can earn - drivers, plumbers, tailors, cleaners, sellers, agents. Post your skill, get verified, start earning today.</p><p><b>Safety:</b> Verified users get priority. Every chat is inside OKOVERSE. Report any bad user to Customer Care.</p>`,
"Terms":`<h3>OKOVERSE Terms & Conditions</h3><p><b>Last Updated:</b> December 2026</p><p><b>1. Who can use OKOVERSE:</b> You must be 18 years or older. You must provide true name, phone, State, LGA and valid ID for verification.</p><p><b>2. Your Account:</b> You are responsible for your password. Do not share your account. OKOVERSE can suspend accounts with fake details.</p><p><b>3. Verified Users:</b> Verified users are checked with ID + Selfie. Verified posts appear first in the Live Feed.</p><p><b>4. Keys:</b> Keys are used to open chats to claim jobs, errands, products or property. Key price is set by Admin Management. Keys are non-refundable after a chat room is opened.</p><p><b>5. Payments:</b> OKOVERSE does not hold your payment unless stated. Agree payment inside chat before starting work. Keep proof of payment.</p><p><b>6. Behaviour:</b> No fraud, no fake posts, no harassment, no hate speech. No posting outside the law of Nigeria.</p><p><b>7. GO VIRAL:</b> Boosted posts appear at the top. Boost fee is set by Admin. Boost does not guarantee a sale or job.</p><p><b>8. Privacy:</b> Your phone and address are only shown to users you chat with. We do not sell your data.</p><p><b>9. Liability:</b> OKOVERSE connects users. Users are responsible for their own agreements, work quality and payments.</p><p><b>10. Changes:</b> We can update these Terms. Continued use means you agree.</p><p>By signing up, you agree to these Terms.</p>`,
"Key Makers":`<h3>Key Makers / Agents — Coin Shop</h3><p>Keys unlock direct chats with posters. Without Keys, you can browse, search and share — but to claim an opportunity, you need Keys.</p><p><b>How to Buy Keys:</b></p><p>1. <b>Online Payment</b> — Pay securely with Paystack, Flutterwave or USSD Code. Keys are added instantly.</p><p>2. <b>Verified Agent</b> — Pay cash or transfer to a Verified Key Maker / Agent. The Agent credits your Keys.</p><p><b>Verified Agents:</b></p><p>• Ade Johnson — 0123456789 — GTBank<br>• Fatima Bello — 9876543210 — Access Bank</p><p><i>Full Agent list is updated by Admin Management. Only pay Agents shown here.</i></p><p><b>Important:</b> Never pay an unverified person. Always confirm your Keys balance after payment. Report fraud to Customer Care.</p><button onclick="alert('Buy Keys online - coming with Supabase + Paystack')">Buy Keys Online</button>`
};
document.querySelectorAll('.dItem').forEach(b=>{
  b.onclick = ()=>{
    const k=b.dataset.page; if(!k) return;
    document.getElementById('modalTitle').textContent=k;
    document.getElementById('modalBody').innerHTML=pages[k]||'';
    document.getElementById('pageModal').classList.remove('hidden'); closeDrawer();
  };
});
document.getElementById('closeModal').onclick=()=>document.getElementById('pageModal').classList.add('hidden');
document.getElementById('logoutBtn').onclick=()=>{ if(confirm('Logout? You will go back to Sign Up / Login.')) location.href='signup-test.html'; };
document.getElementById('viralBtn').onclick=()=>alert('GO VIRAL: Boost your post to top of feed. Price set by Admin.');
document.getElementById('profileBtn').onclick=()=>alert('MY PROFILE: We build profile page next.');
renderStats(); renderFeed();
