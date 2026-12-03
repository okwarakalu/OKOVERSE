const ADMIN_KEY_COST = 5;
let userKeys = 20;

const POSTS = [
{id:1,type:"Vacancy",title:"Plumber Needed",desc:"Fix bathroom pipes, 1 day work",state:"Lagos",lga:"Ikeja",price:"₦25,000",verified:true,poster:"Ade Johnson",viral:false},
{id:2,type:"Errand",title:"Pick Up Package",desc:"Pick up from Wuse 2, deliver to Garki",state:"Abuja",lga:"Wuse",price:"₦3,500",verified:true,poster:"Fatima Bello",viral:false},
{id:3,type:"Job",title:"I Am A Driver - Looking For Work",desc:"5 yrs experience, Abuja / Lagos",state:"Lagos",lga:"Lekki",price:"Negotiable",verified:true,poster:"Chidi Okafor",viral:false},
{id:4,type:"Product",title:"Ankara Fabric - 6 Yards",desc:"Original Ankara, nationwide delivery",state:"Kano",lga:"Kano Municipal",price:"₦12,000",verified:true,poster:"Aisha Store",viral:true},
{id:5,type:"Property",title:"2-Bedroom Flat - Lekki",desc:"Clean, water, security",state:"Lagos",lga:"Lekki",price:"₦1,200,000/yr",verified:true,poster:"Tunde Properties",viral:false},
{id:6,type:"Vacancy",title:"Sales Girl Needed",desc:"Shop in Port Harcourt, full time",state:"Rivers",lga:"PH",price:"₦60,000/mo",verified:false,poster:"Grace Shop",viral:false},
];

function renderStats(){
  const c = t => POSTS.filter(p=>p.type===t).length;
  document.getElementById('statsBar').innerHTML = `
  <div><b>${POSTS.length}</b><span>Total Jobs</span></div>
  <div><b>${c('Vacancy')}</b><span>Vacancies</span></div>
  <div><b>${c('Errand')}</b><span>Errands</span></div>
  <div><b>${c('Product')}</b><span>Products</span></div>
  <div><b>${c('Property')}</b><span>Property</span></div>`;
}
function renderFeed(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  const st = document.getElementById('filterState').value;
  const lg = document.getElementById('filterLGA').value;
  const ty = document.getElementById('filterType').value;
  let list = [...POSTS].sort((a,b)=> (b.verified-a.verified) || (b.id-a.id))
  .filter(p => (!q || (p.title+p.desc+p.state).toLowerCase().includes(q)) && (!st || p.state===st) && (!lg || p.lga===lg) && (!ty || p.type===ty));
  document.getElementById('feed').innerHTML = list.map(p=>`
  <div class="post">
  <span class="tag">${p.type.toUpperCase()} ${p.viral?'• 🔥 VIRAL BOOSTED':''}</span>
  <h3>${p.title} ${p.verified?'✓ Verified':''}</h3>
  <p>👤 ${p.poster} • 📍 ${p.state} - ${p.lga}</p>
  <p>${p.desc}</p>
  <div class="price">${p.price}</div>
  <div class="actions">
  <button onclick="sharePost('${p.title}')">↗ Share</button>
  <button class="chat" onclick="openChat(${p.id})">💬 Chat • ${ADMIN_KEY_COST} Keys</button>
  </div></div>`).join('') || '<p style="text-align:center">No posts found</p>';
}
function sharePost(title){
  const link = location.href;
  if(navigator.share){ navigator.share({title:title,text:title,url:link}); }
  else { navigator.clipboard.writeText(title+' - '+link); alert('Link copied! Share to other users.'); }
}
let currentChat = null;
function openChat(id){
  const p = POSTS.find(x=>x.id===id);
  if(userKeys < ADMIN_KEY_COST){ alert('Not enough Keys. Buy Keys from Key Makers / Agents.'); return; }
  if(!confirm(`Open chat with ${p.poster}?\nCosts ${ADMIN_KEY_COST} Keys to claim this ${p.type}.\nYour balance: ${userKeys} Keys`)) return;
  userKeys -= ADMIN_KEY_COST;
  currentChat = p;
  document.getElementById('chatTitle').textContent = `Chat • ${p.poster} - ${p.title}`;
  document.getElementById('chatKeyCost').textContent = ADMIN_KEY_COST;
  document.getElementById('chatMessages').innerHTML = `<p><b>System:</b> Chat Room created for you + ${p.poster}. You can now talk about: ${p.title} - ${p.price}</p><p><b>Balance:</b> ${userKeys} Keys left</p>`;
  document.getElementById('chatModal').classList.remove('hidden');
}
document.getElementById('sendText').onclick = ()=>{
  const t = document.getElementById('chatText'); if(!t.value) return;
  document.getElementById('chatMessages').innerHTML += `<p><b>You:</b> ${t.value}</p>`; t.value='';
};
document.getElementById('recordBtn').onclick = ()=> alert('Audio Record: Hold to record voice note');
document.getElementById('audioCallBtn').onclick = ()=> alert('Audio Call: Calling '+currentChat.poster+'...');
document.getElementById('videoCallBtn').onclick = ()=> alert('Video Call: Starting video call with '+currentChat.poster+'...');
document.getElementById('closeChat').onclick = ()=> document.getElementById('chatModal').classList.add('hidden');
const drawer = document.getElementById('drawer');
document.getElementById('menuBtn').onclick = ()=> drawer.classList.remove('hidden');
document.getElementById('closeDrawer').onclick = ()=> drawer.classList.add('hidden');
document.getElementById('brightness').oninput = e => document.body.style.filter = `brightness(${e.target.value}%)`;
const pages = {
"Settings":"<p>Notifications ON<br>Language: English<br>Privacy Settings<br>Account Settings</p>",
"General Platforms":"<p>Jobs • Vacancies • Errands • Products • Property<br>All platforms in one feed.</p>",
"Background":"<p>Use slider in menu to change Brightness.</p>",
"Customer Care":"<p><b>Telegram:</b> @OKOVERSE_support<br><b>Google Chat:</b> support@okoverse.com<br><b>Email:</b> support@okoverse.com</p>",
"About Us":"<p>OKOVERSE connects Nigerians to real work. Work. Hustle. Get Paid.</p>",
"Terms":"<p>1. Users must be 18+.<br>2. Verified users get priority.<br>3. Keys are non-refundable after chat opened.<br>4. Platform complies with Nigerian laws.</p>",
"Key Makers":"<p><b>Coin Shop - Verified Key Makers / Agents</b></p><p>Pay via: Paystack • Flutterwave • USSD Code<br>Or pay via Agent:</p><select><option>Ade - 0123456789 - GTBank</option><option>Fatima - 9876543210 - Access Bank</option></select><p><small>Agent list updated by Admin.</small></p>"
};
document.querySelectorAll('.dItem').forEach(b=>{
  b.onclick = ()=>{
    const k = b.dataset.page; if(!k) return;
    document.getElementById('modalTitle').textContent = k;
    document.getElementById('modalBody').innerHTML = pages[k] || '';
    document.getElementById('pageModal').classList.remove('hidden');
    drawer.classList.add('hidden');
  };
});
document.getElementById('closeModal').onclick = ()=> document.getElementById('pageModal').classList.add('hidden');
document.getElementById('logoutBtn').onclick = ()=> { if(confirm('Logout?')) location.href='signup-test.html'; };
document.getElementById('viralBtn').onclick = ()=> alert('GO VIRAL: Boost your post. Costs Keys (Admin sets price).');
document.getElementById('profileBtn').onclick = ()=> alert('MY PROFILE: We build profile page next.');
['searchInput','filterState','filterLGA','filterType'].forEach(id=> document.getElementById(id).addEventListener('input', renderFeed));
renderStats(); renderFeed();
