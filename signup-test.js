// ===== OKOVERSE - Signup / Login - TEST =====
// Signup -> homepage-test.html
// Login -> homepage-test.html
// State + LGA = TYPE + SUGGESTIONS (no dropdown block)

const STATES_LGA = {
"Lagos": ["Ikeja","Lekki","Surulere","Yaba","Ikorodu","Ajah","Victoria Island"],
"Abuja": ["Wuse","Garki","Maitama","Asokoro","Kubwa","Lugbe"],
"Kano": ["Kano Municipal","Nasarawa","Fagge","Dala"],
"Rivers": ["Port Harcourt","Obio-Akpor","Eleme"],
"Abia": ["Umuahia North","Aba North","Aba South"],
"Adamawa": ["Yola North","Yola South","Mubi North"],
"Akwa Ibom": ["Uyo","Eket","Ikot Ekpene"],
"Anambra": ["Awka South","Onitsha North","Nnewi North"],
"Bauchi": ["Bauchi","Misau","Katagum"],
"Bayelsa": ["Yenagoa","Ogbia","Sagbama"],
"Benue": ["Makurdi","Gboko","Otukpo"],
"Borno": ["Maiduguri","Jere","Biu"],
"Cross River": ["Calabar Municipal","Ogoja","Ikom"],
"Delta": ["Asaba","Warri South","Ughelli North"],
"Ebonyi": ["Abakaliki","Afikpo North","Ebonyi"],
"Edo": ["Benin City","Ekpoma","Auchi"],
"Ekiti": ["Ado Ekiti","Ikere","Ilawe"],
"Enugu": ["Enugu North","Enugu South","Nsukka"],
"Gombe": ["Gombe","Kaltungo","Billiri"],
"Imo": ["Owerri Municipal","Orlu","Okigwe"],
"Jigawa": ["Dutse","Hadejia","Gumel"],
"Kaduna": ["Kaduna North","Kaduna South","Zaria","Kafanchan"],
"Katsina": ["Katsina","Daura","Funtua"],
"Kebbi": ["Birnin Kebbi","Argungu","Yauri"],
"Kogi": ["Lokoja","Okene","Idah"],
"Kwara": ["Ilorin West","Ilorin East","Offa"],
"Nasarawa": ["Lafia","Keffi","Karu"],
"Niger": ["Minna","Bida","Suleja"],
"Ogun": ["Abeokuta South","Ijebu Ode","Sango Ota"],
"Ondo": ["Akure South","Ondo West","Owo"],
"Osun": ["Osogbo","Ile-Ife","Ilesa"],
"Oyo": ["Ibadan North","Ibadan South","Ogbomoso"],
"Plateau": ["Jos North","Jos South","Barkin Ladi"],
"Sokoto": ["Sokoto North","Sokoto South","Wamakko"],
"Taraba": ["Jalingo","Wukari","Bali"],
"Yobe": ["Damaturu","Potiskum","Gashua"],
"Zamfara": ["Gusau","Kaura Namoda","Anka"]
};

// --- State + LGA: Type + Suggestions ---
const stateInput = document.getElementById('state');
const lgaInput = document.getElementById('lga');
const stateList = document.getElementById('stateList');
const lgaList = document.getElementById('lgaList');

if(stateInput && stateList){
  Object.keys(STATES_LGA).sort().forEach(s=>{
    const o = document.createElement('option');
    o.value = s;
    stateList.appendChild(o);
  });
  stateInput.addEventListener('input', ()=>{
    const lgas = STATES_LGA[stateInput.value] || [];
    const allLgas = lgas.length ? lgas : Object.values(STATES_LGA).flat();
    lgaList.innerHTML = '';
    allLgas.forEach(l=>{
      const o = document.createElement('option');
      o.value = l;
      lgaList.appendChild(o);
    });
  });
  // Load all LGAs at start so user can type any LGA
  Object.values(STATES_LGA).flat().forEach(l=>{
    const o = document.createElement('option');
    o.value = l;
    lgaList.appendChild(o);
  });
}

// --- Tabs ---
const tabSignup = document.getElementById('tab-signup');
const tabLogin = document.getElementById('tab-login');
const formSignup = document.getElementById('form-signup');
const formLogin = document.getElementById('form-login');

if(tabSignup && tabLogin){
  tabSignup.onclick = () => {
    formSignup.classList.remove('hidden');
    formLogin.classList.add('hidden');
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
  };
  tabLogin.onclick = () => {
    formLogin.classList.remove('hidden');
    formSignup.classList.add('hidden');
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  };
}

// --- SIGN UP -> HOMEPAGE TEST ---
if(formSignup){
  formSignup.addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = formSignup.querySelectorAll('input[type="password"]');
    if(pw.length >= 2 && pw[0].value !== pw[1].value){
      alert('Passwords do not match');
      return;
    }
    window.location.href = 'homepage-test.html';
  });
}

// --- LOGIN -> HOMEPAGE TEST ---
if(formLogin){
  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'homepage-test.html';
  });
}
