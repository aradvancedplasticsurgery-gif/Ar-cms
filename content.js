/* ==========================================
   A.R. Plastic Surgery
   Website Content Manager
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import { db } from "../firebase/firebase-config.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

protectPage();

/* ==========================
   DOM
========================== */

const form=document.getElementById("contentForm");

const heroTitle=document.getElementById("heroTitle");
const heroSubtitle=document.getElementById("heroSubtitle");
const heroButton=document.getElementById("heroButton");

const aboutTitle=document.getElementById("aboutTitle");
const aboutDescription=document.getElementById("aboutDescription");

const doctorName=document.getElementById("doctorName");
const doctorQualification=document.getElementById("doctorQualification");
const doctorDescription=document.getElementById("doctorDescription");

const stat1=document.getElementById("stat1");
const stat2=document.getElementById("stat2");
const stat3=document.getElementById("stat3");
const stat4=document.getElementById("stat4");

const footerText=document.getElementById("footerText");

/* ==========================
   Load Content
========================== */

async function loadContent(){

const ref=doc(db,"website","content");

const snap=await getDoc(ref);

if(!snap.exists()) return;

const data=snap.data();

heroTitle.value=data.heroTitle||"";
heroSubtitle.value=data.heroSubtitle||"";
heroButton.value=data.heroButton||"";

aboutTitle.value=data.aboutTitle||"";
aboutDescription.value=data.aboutDescription||"";

doctorName.value=data.doctorName||"";
doctorQualification.value=data.doctorQualification||"";
doctorDescription.value=data.doctorDescription||"";

stat1.value=data.stat1||"";
stat2.value=data.stat2||"";
stat3.value=data.stat3||"";
stat4.value=data.stat4||"";

footerText.value=data.footerText||"";

}

/* ==========================
   Save Content
========================== */

form.addEventListener("submit",async(e)=>{

e.preventDefault();

await setDoc(

doc(db,"website","content"),

{

heroTitle:heroTitle.value,

heroSubtitle:heroSubtitle.value,

heroButton:heroButton.value,

aboutTitle:aboutTitle.value,

aboutDescription:aboutDescription.value,

doctorName:doctorName.value,

doctorQualification:doctorQualification.value,

doctorDescription:doctorDescription.value,

stat1:stat1.value,

stat2:stat2.value,

stat3:stat3.value,

stat4:stat4.value,

footerText:footerText.value,

updatedAt:serverTimestamp()

},

{

merge:true

}

);

alert("Website content updated successfully.");

});

/* ==========================
   Initialize
========================== */

loadContent();