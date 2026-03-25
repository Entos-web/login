function switchTab(tab){
document.getElementById("email").style.display = tab==="email"?"block":"none";
document.getElementById("phone").style.display = tab==="phone"?"block":"none";
}

async function register(){
await fetch("http://localhost:3000/api/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
email:regEmail.value,
password:regPassword.value,
phone:regPhone.value
})
});
alert("Registered");
}

async function loginEmail(){
const res=await fetch("http://localhost:3000/api/login-email",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
email:emailInput.value,
password:passwordInput.value
})
});
alert(res.ok?"Success":"Fail");
}

async function sendOTP(){
await fetch("http://localhost:3000/api/send-otp",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({phone:phoneInput.value})
});
alert("Check terminal");
}

async function verifyOTP(){
const res=await fetch("http://localhost:3000/api/verify-otp",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
phone:phoneInput.value,
otp:otpInput.value
})
});
alert(res.ok?"OTP success":"Wrong OTP");
}

async function biometricLogin(){
try{
await navigator.credentials.get({publicKey:{challenge:new Uint8Array(32)}});
alert("Biometric success");
}catch{
alert("Biometric failed");
}
}

function toggleMode(){
document.body.classList.toggle("dark");
}
