// PROFILE - ALL BUTTONS FUNCTIONAL
let mySkills = ["Plumbing","Driving","Tailoring"];
let keys = 15, accepted = 12, completed = 9;
let myCV = { name:"Yusuf Musa", phone:"08123456789", state:"Abuja - Wuse", skills:"Plumbing, Driving, Tailoring", experience:"5 years experience. Completed 9 errands. Trust 8/10.", photo:"" };
let rentedUsername = "";
let watchMeVideo = "";

function renderTopSkills(){
  document.getElementById('topSkills').innerHTML = mySkills.slice(0,3).map(s=>`<span class="skillTag">${s}</span>`).join('') || '<p>No skills yet.</p>';
}
function renderCVStatus(){
  document.getElementById('cvStatus').textContent = myCV ? `CV ready: ${myCV.name} - ${myCV.skills}` : 'No CV uploaded yet.';
}
function openModal(title, html){
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('pageModal').classList.remove('hidden');
}
document.getElementById('closeModal').onclick = ()=> document.getElementById('pageModal').classList.add('hidden');

// THEME - Dark / Bright
function setTheme(t){
  document.body.setAttribute('data-theme', t);
  localStorage.setItem('okoverse-theme', t);
  document.getElementById('themeBtn').textContent = t==='dark' ? '☀️ Bright' : '🌙 Dark';
}
document.getElementById('themeBtn').onclick = ()=> setTheme(document.body.getAttribute('data-theme')==='dark' ? 'light' : 'dark');
if(localStorage.getItem('okoverse-theme')) setTheme(localStorage.getItem('okoverse-theme'));

// DRAWER - LEFT FOLDER - Report + Logout + Settings
const drawer=document.getElementById('drawer'), drawerBg=document.getElementById('drawerBg');
function openDrawer(){ drawer.classList.remove('hidden'); drawerBg.classList.remove('hidden'); }
function closeDrawer(){ drawer.classList.add('hidden'); drawerBg.classList.add('hidden'); }
document.getElementById('menuBtn').onclick=openDrawer; document.getElementById('closeDrawer').onclick=closeDrawer; drawerBg.onclick=closeDrawer;
document.getElementById('reportBtn').onclick = ()=>{ closeDrawer(); openModal('Report - Customer Care', `<p>Report a user / problem:</p><textarea id="reportText" placeholder="Describe..."></textarea><button onclick="alert('Report sent to Customer Care!')">Send Report</button><hr><button onclick="window.location.href='mailto:support@okoverse.com'">📧 Email</button><button onclick="window.open('https://t.me/OKOVERSE_support','_blank')">✈️ Telegram</button><button onclick="window.open('https://chat.google.com/','_blank')">💬 Google Chat</button>`); };
document.getElementById('settingsBtn').onclick = ()=>{ closeDrawer(); openModal('Settings', `<p><b>Language:</b> English (Only)</p><p><b>Notifications:</b> Always ON</p><p><b>Privacy:</b> <select><option>Everyone can see my posts</option><option>Verified only</option></select></p>`); };
document.getElementById('logoutBtn').onclick = ()=>{ if(confirm('Logout? Go to Sign Up / Login.')) location.href='signup-test.html'; };

// NAV
document.getElementById('homeBtn').onclick = ()=> location.href='homepage-test.html';
document.getElementById('profileBtn2').onclick = ()=> window.scrollTo({top:0,behavior:'smooth'});
document.getElementById('topSkillsBtn').onclick = ()=> openModal('My Skills', pages["My Skills"]);

// PHOTO - LEFT
document.getElementById('photoInput').addEventListener('change', e=>{
  const f=e.target.files[0]; if(!f) return;
  document.getElementById('profilePhoto').src = URL.createObjectURL(f);
  alert('Profile photo updated!');
});

// HISTORY / LIVE
document.getElementById('completeTaskBtn').onclick = ()=>{
  completed++; document.getElementById('completedTop').textContent=completed;
  document.getElementById('historyList').innerHTML = `<p>✅ New Task - Completed just now</p>` + document.getElementById('historyList').innerHTML;
  document.getElementById('liveUpdate').textContent = `Live: Task completed! Total: ${completed}`;
};

// CV PORTAL - Upload/View for you, View only for visitors
function cvFullHTML(isVisitor){
  return `<p><b>${isVisitor ? 'Viewing as Visitor - View Only' : 'Your CV - You can edit'}</b></p>
  <div class="fullCV"><b>${myCV.name}</b><br>📞 ${myCV.phone}<br>📍 ${myCV.state}<br><br><b>Skills:</b> ${myCV.skills}<br><br><b>Experience:</b><br>${myCV.experience}<br><br><b>Trust:</b> 8/10 ✓ Verified</div>
  ${myCV.photo ? `<img src="${myCV.photo}" style="width:100%;border-radius:10px;margin-top:10px">` : ''}
  ${!isVisitor ? `<hr><p><b>Edit CV:</b></p><input id="cvName" value="${myCV.name}" placeholder="Full Name"><input id="cvPhone" value="${myCV.phone}" placeholder="Phone"><input id="cvSkills" value="${myCV.skills}" placeholder="Skills"><textarea id="cvExp">${myCV.experience}</textarea><label>Upload CV Photo</label><input type="file" id="cvPhotoInput" accept="image/*"><button onclick="saveCV()">Save CV</button>` : `<p class="small">Visitors can view full CV. They cannot edit.</p>`}`;
}
document.getElementById('cvPortalBtn').onclick = ()=> openModal('CV Portal - My CV', cvFullHTML(false));
document.getElementById('viewAsVisitorBtn').onclick = ()=> openModal('CV Portal - Visitor View', cvFullHTML(true));
window.saveCV = function(){
  myCV.name=document.getElementById('cvName').value; myCV.phone=document.getElementById('cvPhone').value;
  myCV.skills=document.getElementById('cvSkills').value; myCV.experience=document.getElementById('cvExp').value;
  const f=document.getElementById('cvPhotoInput').files[0]; if(f) myCV.photo=URL.createObjectURL(f);
  renderCVStatus(); alert('CV saved! Visitors will see full CV.'); document.getElementById('pageModal').classList.add('hidden');
};

// ALL 14 PAGES
const pages = {
"My Skills": `<p>List your skills - up to 10. Top 3 show on your profile.</p>${Array.from({length:10},(_,i)=>`<input id="skill${i}" placeholder="Skill ${i+1}" value="${mySkills[i]||''}">`).join('')}<button onclick="saveSkills()">Save My Skills (10 Max)</button>`,
"Rent Username": `<p><b>Rent Username</b></p><p>Instead of appearing by your profile name, you appear by your username in rooms / posts.</p><p>Current: <b>${rentedUsername || 'Yusuf Musa (profile name)'}</b></p><input id="rentUserInput" placeholder="@e.g. @YusufWorks"><select><option>1 Day</option><option>7 Days</option><option>30 Days</option></select><button onclick="rentUsernameNow()">Rent Username</button>`,
"Post Errand": `<input placeholder="Errand Title"><input placeholder="Location"><input placeholder="Price ₦"><textarea placeholder="Details..."></textarea><button onclick="postNow('Errand')">Post Errand</button>`,
"Post Vacancy": `<input placeholder="Job Title"><input placeholder="Company"><select><option>Male Only</option><option>Female Only</option><option>Both - Male & Female</option></select><input placeholder="Salary ₦"><textarea placeholder="Job details..."></textarea><button onclick="postNow('Vacancy')">Post Vacancy</button>`,
"Post Product": `<input placeholder="Product Name"><input placeholder="Price ₦"><p>Upload up to 3 Photos:</p><input type="file" accept="image/*"><input type="file" accept="image/*"><input type="file" accept="image/*"><p>Video (optional):</p><input type="file" accept="video/*"><button onclick="postNow('Product')">Post Product</button>`,
"Sell Property": `<input placeholder="Property Title - e.g. 2-Bed Lekki"><input placeholder="Location"><input placeholder="Price ₦"><select><option>For Sale</option><option>For Rent</option></select><input type="file" accept="image/*"><textarea placeholder="Property details..."></textarea><button onclick="postNow('Property')">Post Property</button>`,
"Key Shop": `<p><b>Key Shop - Buy Keys</b></p><p>Keys unlock chats to claim jobs.</p><select><option>10 Keys - ₦1,000</option><option>50 Keys - ₦4,500</option><option>100 Keys - ₦8,000</option></select><button onclick="buyKeys()">Buy Keys - Paystack / Flutterwave / USSD</button><p><b>Verified Agents:</b><br>Ade - 0123456789 - GTBank<br>Fatima - 9876543210 - Access Bank</p>`,
"My Key Bag": `<p><b>My Key Bag / My Key Vault</b></p><p>Balance: <b>${keys} Keys</b></p><p>Your Keys are safe here. Use Keys to open chats.</p><button onclick="alert('Key Bag history: You bought 20, used 5, balance 15.')">View Key History</button>`,
"Share Keys": `<p>Share Keys to another user.</p><label>Recipient Coin Wallet ID / Key Bag ID</label><input id="shareWallet" placeholder="e.g. OKO-123456"><label>Amount</label><input id="shareAmt" type="number" placeholder="e.g. 5"><p>Balance: ${keys} Keys</p><button onclick="shareKeysNow()">Send Keys</button>`,
"Watch Me": `<p><b>Watch Me - Your Video Intro</b></p><p>Upload / Record a short video so clients can watch you and trust you.</p><input type="file" id="watchVideo" accept="video/*"><button onclick="uploadWatchMe()">Upload Watch Me Video</button><div id="watchPreview"></div><p class="small">Visitors tap Watch Me to watch your video.</p>`,
"Help Me": `<p><b>Help Me - Request Assistance</b></p><p>Valid for <b>1 Day</b> only. General users can help.</p><input placeholder="What help do you need?"><textarea placeholder="Describe..."></textarea><button onclick="postNow('Help Me Request - 1 Day')">Post Help Me (1 Day)</button>`,
"Clients": `<p><b>Clients - Friends List</b></p><div id="clientsList"></div>`,
"My People": `<p><b>My People - Create a Room</b></p><input placeholder="Room Name"><p>Invite Verified Friends:</p><label><input type="checkbox"> Ade Johnson ✓</label><br><label><input type="checkbox"> Fatima Bello ✓</label><br><label><input type="checkbox"> Chidi Okafor ✓</label><br><button onclick="alert('Room created! Invites sent to My People.')">Create Room</button>`,
"Clubs": `<p><b>Clubs</b></p><button onclick="alert('Joined Men Only Club')">👨 Men Only Club</button><button onclick="alert('Joined Women Only Club')">👩 Women Only Club</button><button onclick="alert('Joined General Club - Both Gender')">👨‍👩‍👧 General Club - Both Gender</button>`
};
document.querySelectorAll('[data-page]').forEach(b=> b.onclick = ()=>{
  openModal(b.dataset.page, pages[b.dataset.page]);
  if(b.dataset.page==='Clients'){
    document.getElementById('clientsList').innerHTML = [
      {n:'Ade Johnson',s:'Online'},{n:'Fatima Bello',s:'Offline'},{n:'Chidi Okafor',s:'Online'},{n:'Aisha Store',s:'Online'}
    ].map(c=>`<div class="clientRow"><span>👤 ${c.n}</span><span>${c.s==='Online'?'🟢 Online':'⚫ Offline'}</span></div>`).join('');
  }
  if(b.dataset.page==='My Key Bag'){ /* balance already in HTML */ }
});

// ACTIONS
window.saveSkills = function(){
  mySkills = []; for(let i=0;i<10;i++){ const v=document.getElementById('skill'+i).value.trim(); if(v) mySkills.push(v); }
  renderTopSkills(); alert(`Saved ${mySkills.length} skills! Top 3 now show on profile.`); document.getElementById('pageModal').classList.add('hidden');
};
window.rentUsernameNow = function(){
  const v=document.getElementById('rentUserInput').value.trim(); if(!v) return alert('Enter username');
  rentedUsername=v; alert(`Rented ${v}! In rooms/posts you now appear as ${v}, not Yusuf Musa.`); document.getElementById('pageModal').classList.add('hidden');
};
window.postNow = function(type){ alert(`${type} posted! It will appear in Live Feed.`); document.getElementById('pageModal').classList.add('hidden'); document.getElementById('liveUpdate').textContent=`Live: You posted ${type}.`; };
window.buyKeys = function(){ keys+=10; document.getElementById('keysBalTop').textContent=keys; alert('Bought 10 Keys! Balance: '+keys); document.getElementById('pageModal').classList.add('hidden'); };
window.shareKeysNow = function(){
  const w=document.getElementById('shareWallet').value; const a=parseInt(document.getElementById('shareAmt').value);
  if(!w||!a) return alert('Enter Wallet ID + Amount'); if(a>keys) return alert('Not enough Keys');
  keys-=a; document.getElementById('keysBalTop').textContent=keys; alert(`Sent ${a} Keys to ${w}. Balance: ${keys}`); document.getElementById('pageModal').classList.add('hidden');
};
window.uploadWatchMe = function(){
  const f=document.getElementById('watchVideo').files[0]; if(!f) return alert('Choose a video first');
  const url=URL.createObjectURL(f); document.getElementById('watchPreview').innerHTML=`<video controls style="width:100%;border-radius:10px" src="${url}"></video><p>Watch Me video ready! Visitors can watch it.</p>`; alert('Watch Me video uploaded!');
};

renderTopSkills(); renderCVStatus();
