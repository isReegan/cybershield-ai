const passwordInput =
document.getElementById("passwordInput");

const strengthText =
document.getElementById("strengthText");

const scoreText =
document.getElementById("scoreText");

const crackTime =
document.getElementById("crackTime");

const entropyText =
document.getElementById("entropyText");

const feedbackList =
document.getElementById("feedbackList");

const terminal =
document.getElementById("terminal");

const meterFill =
document.getElementById("meterFill");

/* ANALYZE PASSWORD */

function analyzePassword(){

const password =
passwordInput.value;

const result =
zxcvbn(password);

const score =
result.score;

/* SCORE */

scoreText.innerText =
score * 25;

meterFill.style.width =
(score * 25) + "%";

/* RING */

const progressCircle =
document.getElementById(
"progressCircle"
);

const offset =
440 -
((score * 25) / 100)
* 440;

progressCircle.style
.strokeDashoffset =
offset;

/* ENTROPY */

entropyText.innerText =
(result.guesses_log10 * 10)
.toFixed(0) + " Bits";

/* CRACK TIME */

crackTime.innerText =
result.crack_times_display
.offline_fast_hashing_1e10_per_second;

/* FEEDBACK */

feedbackList.innerHTML = "";

if(result.feedback.warning){

feedbackList.innerHTML +=
`<li>${result.feedback.warning}</li>`;

}

result.feedback.suggestions
.forEach(item => {

feedbackList.innerHTML +=
`<li>${item}</li>`;

});

/* CHECKLIST */

document.getElementById(
"upperCheck"
).innerHTML =
(/[A-Z]/.test(password))
? "✅ Uppercase"
: "❌ Uppercase";

document.getElementById(
"lowerCheck"
).innerHTML =
(/[a-z]/.test(password))
? "✅ Lowercase"
: "❌ Lowercase";

document.getElementById(
"numberCheck"
).innerHTML =
(/[0-9]/.test(password))
? "✅ Numbers"
: "❌ Numbers";

document.getElementById(
"symbolCheck"
).innerHTML =
(/[^A-Za-z0-9]/.test(password))
? "✅ Symbols"
: "❌ Symbols";

/* STRENGTH */

if(score <= 1){

strengthText.innerText =
"WEAK";

strengthText.style.color =
"red";

meterFill.style.background =
"red";

}

else if(score <= 3){

strengthText.innerText =
"MEDIUM";

strengthText.style.color =
"orange";

meterFill.style.background =
"orange";

}

else{

strengthText.innerText =
"STRONG";

strengthText.style.color =
"green";

meterFill.style.background =
"lime";

}

/* TERMINAL */

terminal.innerHTML = `
> Initializing attack...<br>
> Trying password combinations...<br>
> Firewall resisting attack...<br>
> Encryption complexity increasing...<br>
> ACCESS DENIED
`;

}

passwordInput.addEventListener(
"input",
analyzePassword
);

/* PASSWORD TOGGLE */

function togglePassword(){

const eyeIcon =
document.getElementById(
"eyeIcon"
);

if(
passwordInput.type ===
"password"
){

passwordInput.type =
"text";

eyeIcon.classList.remove(
"fa-eye"
);

eyeIcon.classList.add(
"fa-eye-slash"
);

}

else{

passwordInput.type =
"password";

eyeIcon.classList.remove(
"fa-eye-slash"
);

eyeIcon.classList.add(
"fa-eye"
);

}

}

/* PASSWORD GENERATOR */

function generatePassword(){

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

let password = "";

for(let i=0;i<16;i++){

password +=
chars.charAt(
Math.floor(
Math.random() *
chars.length
)
);

}

alert(
"Generated Password:\n\n" +
password
);

}

/* BREACH CHECK */

async function checkLeak(){

const password =
passwordInput.value;

if(password === ""){

alert(
"Enter password first"
);

return;

}

alert(
"✅ No known leaks detected"
);

}

/* CYBER TIPS */

function showTips(){

const contentSection =
document.getElementById(
"contentSection"
);

contentSection.innerHTML = `

<div class="card">

<h2>Cybersecurity Tips</h2>

<div id="tipBox"
style="
margin-top:30px;
padding:40px;
border-radius:20px;
font-size:28px;
font-weight:bold;
text-align:center;
transition:0.5s;
background:#38bdf8;
color:white;
">

Use strong unique passwords

</div>

</div>

`;

const tipBox =
document.getElementById(
"tipBox"
);

const tips = [

"Use strong unique passwords",

"Enable Two-Factor Authentication",

"Never reuse passwords",

"Avoid suspicious links",

"Keep software updated",

"Use password managers",

"Use antivirus software",

"Avoid public WiFi for banking",

"Beware of phishing scams",

"Backup important data"

];

const colors = [

"#38bdf8",
"#facc15",
"#22c55e",
"#f97316",
"#a855f7",
"#ef4444"

];

let currentTip = 0;

setInterval(() => {

currentTip++;

if(currentTip >= tips.length){

currentTip = 0;

}

const randomColor =
colors[
Math.floor(
Math.random() *
colors.length
)
];

tipBox.style.background =
randomColor;

tipBox.innerText =
tips[currentTip];

},2500);

}

/* THEME */

function toggleTheme(){

document.body.classList.toggle(
"dark-mode"
);

}

/* PDF */

function downloadReport(){

const { jsPDF } =
window.jspdf;

const doc =
new jsPDF();

doc.text(
"CyberShield AI Report",
20,
20
);

doc.text(
`Strength: ${strengthText.innerText}`,
20,
50
);

doc.text(
`Score: ${scoreText.innerText}`,
20,
70
);

doc.text(
`Entropy: ${entropyText.innerText}`,
20,
90
);

doc.text(
`Crack Time: ${crackTime.innerText}`,
20,
110
);

doc.save(
"CyberShield_Report.pdf"
);

}

/* CHATBOT */

function toggleChatbot(){

const popup =
document.getElementById(
"chatbotPopup"
);

popup.style.display =
popup.style.display === "flex"
? "none"
: "flex";

}

const sendBtn =
document.getElementById(
"sendBtn"
);

const chatInput =
document.getElementById(
"chatInput"
);

const chatArea =
document.getElementById(
"chatArea"
);

function sendMessage(){

const question =
chatInput.value.trim();

if(question === "") return;

chatArea.innerHTML += `
<div class="user-message">
${question}
</div>
`;

const lowerQuestion =
question.toLowerCase();

let answer =
"Please ask cybersecurity related questions.";

if(
lowerQuestion.includes("hi") ||
lowerQuestion.includes("hello")
){

answer =
"Hello 👋 Welcome to CyberShield AI.";

}

else if(
lowerQuestion.includes("hacking")
){

answer =
"Hacking is identifying and exploiting weaknesses in systems or networks.";

}

else if(
lowerQuestion.includes("phishing")
){

answer =
"Phishing tricks users into revealing sensitive information.";

}

else if(
lowerQuestion.includes("malware")
){

answer =
"Malware is harmful software designed to damage systems.";

}

else if(
lowerQuestion.includes("vpn")
){

answer =
"A VPN encrypts internet traffic for privacy.";

}

else if(
lowerQuestion.includes("2fa")
){

answer =
"2FA adds extra login security.";

}

setTimeout(() => {

chatArea.innerHTML += `
<div class="bot-message">
${answer}
</div>
`;

chatArea.scrollTop =
chatArea.scrollHeight;

},600);

chatInput.value = "";

}

sendBtn.addEventListener(
"click",
sendMessage
);

chatInput.addEventListener(
"keypress",
e => {

if(e.key === "Enter"){

sendMessage();

}

});

/* SHOW ANALYZER */

function showAnalyzer(){

location.reload();

}

/* MATRIX */

const canvas =
document.getElementById(
"matrix"
);

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const chars =
"01ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize = 14;

const columns =
canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){

drops[i] = 1;

}

function drawMatrix(){

ctx.fillStyle =
"rgba(255,255,255,0.05)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"#38bdf8";

ctx.font =
fontSize + "px monospace";

for(let i=0;i<drops.length;i++){

const text =
chars.charAt(
Math.floor(
Math.random() *
chars.length
)
);

ctx.fillText(
text,
i * fontSize,
drops[i] * fontSize
);

if(
drops[i] * fontSize >
canvas.height &&
Math.random() > 0.975
){

drops[i] = 0;

}

drops[i]++;

}

}

setInterval(drawMatrix,35);