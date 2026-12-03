// ===== OKOVERSE - Signup / Login - TEST =====
// Signup -> homepage-test.html
// Login -> homepage-test.html

// --- 36 States + LGA (short list, add more later) ---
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

// --- Fill State dropdown ---
const stateSelect = document.getElementById('state');
const lgaSelect = document.getElementById('lga');

if(stateSelect){
  Object.keys(STATES_LGA).sort().forEach(s=>{
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    stateSelect.appendChild(o);
  });
  stateSelect.addEventListener('change', ()=>{
    const lgas = STATES_LGA[stateSelect.value] || [];
    lgaSelect.innerHTML = '<option value="">Select LGA</option>';
    lgas.forEach(l=>{
      const o = document.createElement('option');
      o.value = l; o.textContent = l;
      lgaSelect.appendChild(o);
    });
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
    // Password check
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
