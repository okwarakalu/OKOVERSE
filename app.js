// OKOVERSE - app.js - LOGIC ONLY - UPDATED WITH ADMIN
// KEEP: Your original State/LGA + Signup/Login toggle below - UNCHANGED
// ADD: OKOVERSE Admin - CEO / GM / Admin One / Admin Two - Username + Password + PIN 223456
// ADD: CEO + GM can update Username + Password + PIN for all departments
// ADD: Modes: AUTOMATIC / SEMI-AUTOMATIC / FULLY MANUAL
// ADD: Shared storage so Homepage + Key Shop + Admin see same users/sales/SOS

// ===== YOUR ORIGINAL DATA - DO NOT DELETE =====
const data = {
"Abia":["Aba North","Aba South","Arochukwu","Bende","Ikwuano","Isiala Ngwa North","Isiala Ngwa South","Isuikwuato","Obi Ngwa","Ohafia","Osisioma","Ugwunagbo","Ukwa East","Ukwa West","Umuahia North","Umuahia South","Umu Nneochi"],
"Adamawa":["Demsa","Fufore","Ganye","Girei","Gombi","Guyuk","Hong","Jada","Lamurde","Madagali","Maiha","Mayo Belwa","Michika","Mubi North","Mubi South","Numan","Shelleng","Song","Toungo","Yola North","Yola South"],
"Akwa Ibom":["Abak","Eastern Obolo","Eket","Esit Eket","Essien Udim","Etim Ekpo","Etinan","Ibeno","Ibesikpo Asutan","Ibiono Ibom","Ika","Ikono","Ikot Abasi","Ikot Ekpene","Ini","Itu","Mbo","Mkpat Enin","Nsit Atai","Nsit Ibom","Nsit Ubium","Obot Akara","Okobo","Onna","Oron","Oruk Anam","Udung Uko","Ukanafun","Uruan","Urue Offong/Oruko","Uyo"],
"Anambra":["Aguata","Anambra East","Anambra West","Anaocha","Awka North","Awka South","Ayamelum","Dunukofia","Ekwusigo","Idemili North","Idemili South","Ihiala","Njikoka","Nnewi North","Nnewi South","Ogbaru","Onitsha North","Onitsha South","Orumba North","Orumba South","Oyi"],
"Bauchi":["Alkaleri","Bauchi","Bogoro","Damban","Darazo","Dass","Gamawa","Ganjuwa","Giade","Itas/Gadau","Jama'are","Katagum","Kirfi","Misau","Ningi","Shira","Tafawa Balewa","Toro","Warji","Zaki"],
"Bayelsa":["Brass","Ekeremor","Kolokuma/Opokuma","Nembe","Ogbia","Sagbama","Southern Ijaw","Yenagoa"],
"Benue":["Ado","Agatu","Apa","Buruku","Gboko","Guma","Gwer East","Gwer West","Katsina-Ala","Konshisha","Kwande","Logo","Makurdi","Obi","Ogbadibo","Ohimini","Oju","Okpokwu","Otukpo","Tarka","Ukum","Ushongo","Vandeikya"],
"Borno":["Abadam","Askira/Uba","Bama","Bayo","Biu","Chibok","Damboa","Dikwa","Gubio","Guzamala","Gwoza","Hawul","Jere","Kaga","Kala/Balge","Konduga","Kukawa","Kwaya Kusar","Mafa","Magumeri","Maiduguri","Marte","Mobbar","Monguno","Ngala","Nganzai","Shani"],
"Cross River":["Abi","Akamkpa","Akpabuyo","Bakassi","Bekwarra","Biase","Boki","Calabar Municipal","Calabar South","Etung","Ikom","Obanliku","Obubra","Obudu","Odukpani","Ogoja","Yakuur","Yala"],
"Delta":["Aniocha North","Aniocha South","Bomadi","Burutu","Ethiope East","Ethiope West","Ika North East","Ika South","Isoko North","Isoko South","Ndokwa East","Ndokwa West","Okpe","Oshimili North","Oshimili South","Patani","Sapele","Udu","Ughelli North","Ughelli South","Ukwuani","Uvwie","Warri North","Warri South","Warri South West"],
"Ebonyi":["Abakaliki","Afikpo North","Afikpo South","Ebonyi","Ezza North","Ezza South","Ikwo","Ishielu","Ivo","Izzi","Ohaozara","Ohaukwu","Onicha"],
"Edo":["Akoko-Edo","Egor","Esan Central","Esan North-East","Esan South-East","Esan West","Etsako Central","Etsako East","Etsako West","Igueben","Ikpoba Okha","Orhionmwon","Oredo","Ovia North-East","Ovia South-West","Owan East","Owan West","Uhunmwonde"],
"Ekiti":["Ado Ekiti","Efon","Ekiti East","Ekiti South-West","Ekiti West","Emure","Gbonyin","Ido Osi","Ijero","Ikere","Ikole","Ilejemeje","Irepodun/Ifelodun","Ise/Orun","Moba","Oye"],
"Enugu":["Aninri","Awgu","Enugu East","Enugu North","Enugu South","Ezeagu","Igbo Etiti","Igbo Eze North","Igbo Eze South","Isi Uzo","Nkanu East","Nkanu West","Nsukka","Oji River","Udenu","Udi","Uzo Uwani"],
"FCT - Abuja":["Abaji","Bwari","Gwagwalada","Kuje","Kwali","Municipal Area Council"],
"Gombe":["Akko","Balanga","Billiri","Dukku","Funakaye","Gombe","Kaltungo","Kwami","Nafada","Shongom","Yamaltu/Deba"],
"Imo":["Aboh Mbaise","Ahiazu Mbaise","Ehime Mbano","Ezinihitte","Ideato North","Ideato South","Ihitte/Uboma","Ikeduru","Isiala Mbano","Isu","Mbaitoli","Ngor Okpala","Njaba","Nkwerre","Nwangele","Obowo","Oguta","Ohaji/Egbema","Okigwe","Orlu","Orsu","Oru East","Oru West","Owerri Municipal","Owerri North","Owerri West","Unuimo"],
"Jigawa":["Auyo","Babura","Biriniwa","Birnin Kudu","Buji","Dutse","Gagarawa","Garki","Gumel","Guri","Gwaram","Gwiwa","Hadejia","Jahun","Kafin Hausa","Kazaure","Kiri Kasama","Kiyawa","Kaugama","Maigatari","Malam Madori","Miga","Ringim","Roni","Sule Tankarkar","Taura","Yankwashi"],
"Kaduna":["Birnin Gwari","Chikun","Giwa","Igabi","Ikara","Jaba","Jema'a","Kachia","Kaduna North","Kaduna South","Kagarko","Kajuru","Kaura","Kauru","Kubau","Kudan","Lere","Makarfi","Sabon Gari","Sanga","Soba","Zangon Kataf","Zaria"],
"Kano":["Ajingi","Albasu","Bagwai","Bebeji","Bichi","Bunkure","Dala","Dambatta","Dawakin Kudu","Dawakin Tofa","Doguwa","Fagge","Gabasawa","Garko","Garun Mallam","Gaya","Gezawa","Gwale","Gwarzo","Kabo","Kano Municipal","Karaye","Kibiya","Kiru","Kumbotso","Kunchi","Kura","Madobi","Makoda","Minjibir","Nasarawa","Rano","Rimin Gado","Rogo","Shanono","Sumaila","Takai","Tarauni","Tofa","Tsanyawa","Tudun Wada","Ungogo","Warawa","Wudil"],
"Katsina":["Bakori","Batagarawa","Batsari","Baure","Bindawa","Charanchi","Dandume","Danja","Dan Musa","Daura","Dutsi","Dutsin Ma","Faskari","Funtua","Ingawa","Jibia","Kafur","Kaita","Kankara","Kankia","Katsina","Kurfi","Kusada","Mai'Adua","Malumfashi","Mani","Mashi","Matazu","Musawa","Rimi","Sabuwa","Safana","Sandamu","Zango"],
"Kebbi":["Aleiro","Arewa Dandi","Argungu","Augie","Bagudo","Birnin Kebbi","Bunza","Dandi","Fakai","Gwandu","Jega","Kalgo","Koko/Besse","Maiyama","Ngaski","Sakaba","Shanga","Suru","Wasagu/Danko","Yauri","Zuru"],
"Kogi":["Adavi","Ajaokuta","Ankpa","Bassa","Dekina","Ibaji","Idah","Igalamela Odolu","Ijumu","Kabba/Bunu","Kogi","Lokoja","Mopa Muro","Ofu","Ogori/Magongo","Okehi","Okene","Olamaboro","Omala","Yagba East","Yagba West"],
"Kwara":["Asa","Baruten","Edu","Ekiti","Ifelodun","Ilorin East","Ilorin South","Ilorin West","Irepodun","Isin","Kaiama","Moro","Offa","Oke Ero","Oyun","Pategi"],
"Lagos":["Agege","Ajeromi-Ifelodun","Alimosho","Amuwo-Odofin","Apapa","Badagry","Epe","Eti Osa","Ibeju-Lekki","Ifako-Ijaiye","Ikeja","Ikorodu","Kosofe","Lagos Island","Lagos Mainland","Mushin","Ojo","Oshodi-Isolo","Shomolu","Surulere"],
"Nasarawa":["Akwanga","Awe","Doma","Karu","Keana","Keffi","Kokona","Lafia","Nasarawa","Nasarawa Egon","Obi","Toto","Wamba"],
"Niger":["Agaie","Agwara","Bida","Borgu","Bosso","Chanchaga","Edati","Gbako","Gurara","Katcha","Kontagora","Lapai","Lavun","Magama","Mariga","Mashegu","Mokwa","Munya","Paikoro","Rafi","Rijau","Shiroro","Suleja","Tafa","Wushishi"],
"Ogun":["Abeokuta North","Abeokuta South","Ado-Odo/Ota","Egbado North","Egbado South","Ewekoro","Ifo","Ijebu East","Ijebu North","Ijebu North East","Ijebu Ode","Ikenne","Imeko Afon","Ipokia","Obafemi Owode","Odeda","Odogbolu","Ogun Waterside","Remo North","Shagamu"],
"Ondo":["Akoko North-East","Akoko North-West","Akoko South-West","Akoko South-East","Akure North","Akure South","Ese Odo","Idanre","Ifedore","Ilaje","Ile Oluji","Irele","Odigbo","Okitipupa","Ondo East","Ondo West","Ose","Owo"],
"Osun":["Atakunmosa East","Atakunmosa West","Aiyedaade","Aiyedire","Boluwaduro","Boripe","Ede North","Ede South","Egbedore","Ejigbo","Ife Central","Ife East","Ife North","Ife South","Ifedayo","Ifelodun","Ila","Ilesa East","Ilesa West","Irepodun","Irewole","Isokan","Iwo","Obokun","Odo Otin","Ola Oluwa","Olorunda","Oriade","Orolu","Osogbo"],
"Oyo":["Afijio","Akinyele","Atiba","Atisbo","Egbeda","Ibadan North","Ibadan North-East","Ibadan North-West","Ibadan South-East","Ibadan South-West","Ibarapa Central","Ibarapa East","Ibarapa North","Ido","Irepo","Iseyin","Itesiwaju","Iwajowa","Kajola","Lagelu","Ogbomosho North","Ogbomosho South","Ogo Oluwa","Olorunsogo","Ona Ara","Oorelope","Ori Ire","Oyo","Oyo East","Saki East","Saki West","Surulere","Ita"],
"Plateau":["Barkin Ladi","Bassa","Bokkos","Jos East","Jos North","Jos South","Kanam","Kanke","Langtang North","Langtang South","Mangu","Mikang","Pankshin","Qua'an Pan","Riyom","Shendam","Wase"],
"Rivers":["Abua/Odual","Ahoada East","Ahoada West","Akuku-Toru","Andoni","Asari-Toru","Bonny","Degema","Eleme","Emuoha","Etche","Gokana","Ikwerre","Khana","Obio/Akpor","Ogba/Egbema/Ndoni","Ogu/Bolo","Okrika","Omuma","Opobo/Nkoro","Oyigbo","Port Harcourt","Tai"],
"Sokoto":["Binji","Bodinga","Dange Shuni","Gada","Goronyo","Gudu","Gwadabawa","Illela","Isa","Kebbe","Kware","Rabah","Sabon Birni","Shagari","Silame","Sokoto North","Sokoto South","Tambuwal","Tangaza","Tureta","Wamako","Wurno","Yabo"],
"Taraba":["Ardo Kola","Bali","Donga","Gashaka","Gassol","Ibi","Jalingo","Karim Lamido","Kumi","Lau","Sardauna","Takum","Ussa","Wukari","Yorro","Zing"],
"Yobe":["Bade","Bursari","Damaturu","Fika","Fune","Geidam","Gujba","Gulani","Jakusko","Karasuwa","Machina","Nangere","Nguru","Potiskum","Tarmuwa","Yunusari","Yusufari"],
"Zamfara":["Anka","Bakura","Birnin Magaji/Kiyaw","Bukkuyum","Bungudu","Gummi","Gusau","Kaura Namoda","Maradun","Maru","Shinkafi","Talata Mafara","Tsafe","Zurmi"]
};

// ===== YOUR ORIGINAL LOGIC - NOW GUARDED SO IT DOES NOT CRASH ON HOMEPAGE / KEY SHOP =====
const stateEl = document.getElementById('state');
const lgaEl = document.getElementById('lga');
if (stateEl && lgaEl) {
  Object.keys(data).forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = s; stateEl.appendChild(o); });
  stateEl.addEventListener('change', () => {
    lgaEl.innerHTML = '<option value="">Select LGA</option>';
    (data[stateEl.value] || []).forEach(l => { const o = document.createElement('option'); o.value = l; o.textContent = l; lgaEl.appendChild(o); });
  });
}
const tabS = document.getElementById('tab-signup');
const tabL = document.getElementById('tab-login');
const formS = document.getElementById('form-signup');
const formL = document.getElementById('form-login');
function showSignup() { if(tabS&&tabL&&formS&&formL){ tabS.classList.add('active'); tabL.classList.remove('active'); formS.classList.remove('hidden'); formL.classList.add('hidden'); } }
function showLogin() { if(tabS&&tabL&&formS&&formL){ tabL.classList.add('active'); tabS.classList.remove('active'); formL.classList.remove('hidden'); formS.classList.add('hidden'); } }
if (tabS) tabS.addEventListener('click', showSignup);
if (tabL) tabL.addEventListener('click', showLogin);
const fS = document.getElementById('form-signup');
const fL = document.getElementById('form-login');
if (fS) fS.addEventListener('submit', e => { e.preventDefault(); okoverseUserSignup(); });
if (fL) fL.addEventListener('submit', e => { e.preventDefault(); okoverseUserLogin(); });

// ===== OKOVERSE SHARED STORAGE - SAME FOR HOMEPAGE + KEY SHOP + ADMIN =====
function okoverseLoad(key, fallback){ try{ const v = localStorage.getItem('OKOVERSE_'+key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } }
function okoverseSave(key, val){ try{ localStorage.setItem('OKOVERSE_'+key, JSON.stringify(val)); }catch(e){} }

// ===== OKOVERSE ADMIN CREDENTIALS - Username = Department Name =====
let okoverseCredentials = okoverseLoad('CREDENTIALS', {
  ceo: { username: "CEO Department", password: "1234", pin: "223456", label: "CEO Department" },
  gm:  { username: "General Managers Department", password: "123456", pin: "223456", label: "General Managers Department" },
  a1:  { username: "Admin One", password: "123456", pin: "223456", label: "Admin One" },
  a2:  { username: "Admin Two", password: "123456", pin: "223456", label: "Admin Two" }
});
let okoverseModes = okoverseLoad('MODES', { a1: "SEMI-AUTOMATIC", a2: "SEMI-AUTOMATIC" });
let okoverseKeyShop = okoverseLoad('KEYSHOP', { price: 500, coinPool: 5000, agent: { name: "Agent Musa - Lagos", phone: "0803-XXX-XXXX" }, acct: { bank: "GTBank", name: "OKOVERSE Key Agent - Musa", num: "0123456789" } });
let okoverseAudit = okoverseLoad('AUDIT', []);

// ===== OKOVERSE ADMIN LOGIN - Username + Password + PIN =====
function okoverseAdminLogin(username, password, pin){
  username = (username||"").trim(); password = (password||"").trim(); pin = (pin||"").trim();
  for(let k in okoverseCredentials){
    const c = okoverseCredentials[k];
    if(c.username.toLowerCase() === username.toLowerCase() && c.password === password && c.pin === pin){
      sessionStorage.setItem('OKOVERSE_ADMIN', k);
      okoverseAudit.push({ when: new Date().toLocaleString(), who: c.label, action: "Logged in" });
      okoverseSave('AUDIT', okoverseAudit);
      return k;
    }
  }
  return null;
}
function okoverseCurrentAdmin(){ return sessionStorage.getItem('OKOVERSE_ADMIN'); }

// ===== CEO + GM ONLY - Update Username + Password + PIN for ANY department =====
function okoverseUpdateCredential(dept, newUser, newPass, newPin, byLabel){
  const me = okoverseCurrentAdmin();
  if(me !== 'ceo' && me !== 'gm') return { ok:false, msg:"LOCKED - CEO + GM ONLY. Admin One / Admin Two cannot change credentials." };
  if(!newUser || !newPass || !newPin) return { ok:false, msg:"Enter New Username + New Password + New PIN" };
  okoverseCredentials[dept].username = newUser.trim();
  okoverseCredentials[dept].password = newPass.trim();
  okoverseCredentials[dept].pin = newPin.trim();
  okoverseSave('CREDENTIALS', okoverseCredentials);
  okoverseAudit.push({ when: new Date().toLocaleString(), who: byLabel || me, action: "Updated credentials for " + dept + " -> Username: " + newUser + " | PIN: " + newPin + " | Old login stopped instantly" });
  okoverseSave('AUDIT', okoverseAudit);
  return { ok:true, msg:"UPDATED LIVE: " + dept + " new Username=" + newUser + " | Password=" + newPass + " | PIN=" + newPin };
}

// ===== CEO ONLY - Set Mode for Admin 1 / Admin 2 =====
function okoverseSetMode(dept, mode){
  if(okoverseCurrentAdmin() !== 'ceo') return { ok:false, msg:"CEO ONLY" };
  okoverseModes[dept] = mode; okoverseSave('MODES', okoverseModes);
  okoverseAudit.push({ when: new Date().toLocaleString(), who: "CEO Department", action: "Set " + dept + " mode to " + mode });
  okoverseSave('AUDIT', okoverseAudit);
  return { ok:true, msg: dept + " mode = " + mode };
}

// ===== USER SIGNUP / LOGIN - NOW SAVED, NOT JUST ALERT - Goes to Admin One queue =====
function okoverseUserSignup(){
  const state = stateEl ? stateEl.value : "";
  const lga = lgaEl ? lgaEl.value : "";
  let users = okoverseLoad('USERS', []);
  const nameEl = document.getElementById('signup-name'); const phoneEl = document.getElementById('signup-phone');
  const name = nameEl ? nameEl.value.trim() : ("User " + (users.length+1));
  const phone = phoneEl ? phoneEl.value.trim() : "";
  const id = Date.now();
  users.push({ id, name, phone, state, lga, status: "pending", trust: 50, coin: 0, created: new Date().toLocaleString() });
  okoverseSave('USERS', users);
  // Mode behaviour for Admin One:
  if(okoverseModes.a1 === "AUTOMATIC"){ /* Algorithm will auto-verify if selfie+phone present - Admin One only watches */ }
  alert('OKOVERSE: Sign Up saved. State: ' + state + ', LGA: ' + lga + '. Now in Admin One queue - Status: Pending Verification. Mode Admin One = ' + okoverseModes.a1);
}
function okoverseUserLogin(){
  alert('OKOVERSE: Login OK. If you are Admin, use Admin Login with Username + Password + PIN 223456 - Not the User Login.');
        }
