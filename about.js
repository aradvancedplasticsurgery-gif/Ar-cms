/* ==========================================
   A.R. Plastic Surgery
   About Page
========================================== */

import { db } from "./firebase/firebase-config.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const aboutTitle=document.getElementById("aboutTitle");
const aboutDescription=document.getElementById("aboutDescription");

const doctorName=document.getElementById("doctorName");
const doctorQualification=document.getElementById("doctorQualification");
const doctorDescription=document.getElementById("doctorDescription");

const missionText=document.getElementById("missionText");
const visionText=document.getElementById("visionText");

const footerText=document.getElementById("footerText");

const stat1=document.getElementById("stat1");
const stat2=document.getElementById("stat2");
const stat3=document.getElementById("stat3");
const stat4=document.getElementById("stat4");

/* ==========================
Load About Content
========================== */

async function loadContent(){

try{

const snap=await getDoc(
doc(db,"website","content")
);

if(!snap.exists()) return;

const data=snap.data();

aboutTitle.textContent=
data.aboutTitle ||
"About A.R. Plastic Surgery";

aboutDescription.textContent=
data.aboutDescription || "";

doctorName.textContent=
data.doctorName ||
"Dr. Ashok Reddy";

doctorQualification.textContent=
data.doctorQualification || "";

doctorDescription.textContent=
data.doctorDescription || "";

missionText.textContent=
data.mission ||
"Deliver safe, ethical and world-class plastic surgery.";

visionText.textContent=
data.vision ||
"Become the most trusted plastic surgery centre.";

footerText.textContent=
data.footerText || "";

stat1.textContent=data.stat1 || "0";
stat2.textContent=data.stat2 || "0";
stat3.textContent=data.stat3 || "0";
stat4.textContent=data.stat4 || "0";

}catch(error){

console.error(error);

}

}

/* ==========================
Counter Animation
========================== */

function counter(element){

const target=parseInt(element.textContent);

if(isNaN(target)) return;

let value=0;

const step=Math.max(1,target/80);

const timer=setInterval(()=>{

value+=step;

if(value>=target){

value=target;

clearInterval(timer);

}

element.textContent=Math.floor(value);

},20);

}

window.addEventListener("load",()=>{

setTimeout(()=>{

counter(stat1);
counter(stat2);
counter(stat3);

},400);

});

/* ==========================
Image Animation
========================== */

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("load",()=>{

img.classList.add("loaded");

});

});

/* ==========================
Initialize
========================== */

loadContent();