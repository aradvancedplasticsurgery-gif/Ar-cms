/* ==========================================
   A.R. Plastic Surgery
   Security Manager
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc,
setDoc,
collection,
query,
orderBy,
limit,
getDocs,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

protectPage();

/* ==========================
DOM
========================== */

const enable2FA=document.getElementById("enable2FA");
const forcePasswordChange=document.getElementById("forcePasswordChange");

const sessionTimeout=document.getElementById("sessionTimeout");

const passwordLength=document.getElementById("passwordLength");

const requireUppercase=document.getElementById("requireUppercase");
const requireNumber=document.getElementById("requireNumber");
const requireSpecial=document.getElementById("requireSpecial");

const maxAttempts=document.getElementById("maxAttempts");

const saveButton=document.getElementById("saveSecurity");

const loginTable=document.getElementById("loginTable");

/* ==========================
Load Settings
========================== */

async function loadSettings(){

const ref=doc(db,"settings","security");

const snap=await getDoc(ref);

if(!snap.exists()) return;

const data=snap.data();

enable2FA.checked=data.enable2FA||false;

forcePasswordChange.checked=data.forcePasswordChange||false;

sessionTimeout.value=data.sessionTimeout||30;

passwordLength.value=data.passwordLength||8;

requireUppercase.checked=data.requireUppercase||false;

requireNumber.checked=data.requireNumber||false;

requireSpecial.checked=data.requireSpecial||false;

maxAttempts.value=data.maxAttempts||5;

}

/* ==========================
Save Settings
========================== */

saveButton.addEventListener("click",async()=>{

await setDoc(

doc(db,"settings","security"),

{

enable2FA:enable2FA.checked,

forcePasswordChange:forcePasswordChange.checked,

sessionTimeout:Number(sessionTimeout.value),

passwordLength:Number(passwordLength.value),

requireUppercase:requireUppercase.checked,

requireNumber:requireNumber.checked,

requireSpecial:requireSpecial.checked,

maxAttempts:Number(maxAttempts.value),

updatedAt:serverTimestamp()

},

{

merge:true

}

);

alert("Security settings saved.");

});

/* ==========================
Login History
========================== */

async function loadLoginHistory(){

const q=query(

collection(db,"loginHistory"),

orderBy("loginTime","desc"),

limit(20)

);

const snapshot=await getDocs(q);

loginTable.innerHTML="";

snapshot.forEach(docItem=>{

const item=docItem.data();

loginTable.innerHTML+=`

<tr>

<td>${item.loginTime||""}</td>

<td>${item.user||""}</td>

<td>${item.device||""}</td>

<td>${item.status||""}</td>

</tr>

`;

});

}

/* ==========================
Auto Logout
========================== */

let timeoutId;

function resetSession(){

clearTimeout(timeoutId);

const minutes=Number(sessionTimeout.value)||30;

timeoutId=setTimeout(()=>{

alert("Session expired.");

window.location.href="login.html";

},minutes*60*1000);

}

["click","keydown","mousemove","touchstart"].forEach(event=>{

document.addEventListener(event,resetSession);

});

/* ==========================
Initialize
========================== */

loadSettings();

loadLoginHistory();

resetSession();