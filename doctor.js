/* ==========================================
   A.R. Plastic Surgery
   Doctor Profile Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc,
collection,
query,
orderBy,
getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM Elements
========================== */

const doctorName=document.getElementById("doctorName");
const doctorQualification=document.getElementById("doctorQualification");
const doctorDescription=document.getElementById("doctorDescription");

const experience=document.getElementById("experience");
const specialities=document.getElementById("specialities");
const achievements=document.getElementById("achievements");

const expertiseGrid=document.getElementById("expertiseGrid");
const educationTimeline=document.getElementById("educationTimeline");
const membershipGrid=document.getElementById("membershipGrid");

const footerText=document.getElementById("footerText");

/* ==========================
Load Doctor Profile
========================== */

async function loadDoctorProfile(){

try{

const snapshot=await getDoc(
doc(db,"website","doctor")
);

if(!snapshot.exists()) return;

const doctor=snapshot.data();

doctorName.textContent=
doctor.name || "";

doctorQualification.textContent=
doctor.qualification || "";

doctorDescription.textContent=
doctor.description || "";

experience.textContent=
doctor.experience || "";

specialities.textContent=
doctor.specialities || "";

achievements.textContent=
doctor.achievements || "";

footerText.textContent=
doctor.footerText || "";

}catch(error){

console.error(error);

}

}

/* ==========================
Load Expertise
========================== */

async function loadExpertise(){

try{

const q=query(

collection(db,"doctorExpertise"),

orderBy("order")

);

const snapshot=await getDocs(q);

expertiseGrid.innerHTML="";

snapshot.forEach(item=>{

const data=item.data();

expertiseGrid.innerHTML+=`

<div class="glass-card">

<h3>

${data.title}

</h3>

<p>

${data.description}

</p>

</div>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Education Timeline
========================== */

async function loadEducation(){

try{

const q=query(

collection(db,"doctorEducation"),

orderBy("year","asc")

);

const snapshot=await getDocs(q);

educationTimeline.innerHTML="";

snapshot.forEach(item=>{

const data=item.data();

educationTimeline.innerHTML+=`

<div class="timeline-item">

<div class="timeline-year">

${data.year}

</div>

<div class="timeline-content">

<h3>

${data.title}

</h3>

<p>

${data.institute}

</p>

</div>

</div>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Professional Memberships
========================== */

async function loadMemberships(){

try{

const q=query(

collection(db,"doctorMemberships"),

orderBy("name")

);

const snapshot=await getDocs(q);

membershipGrid.innerHTML="";

snapshot.forEach(item=>{

const data=item.data();

membershipGrid.innerHTML+=`

<div class="glass-card">

<h3>

${data.name}

</h3>

<p>

${data.description}

</p>

</div>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Page Animation
========================== */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},

{

threshold:0.15

}

);

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});

/* ==========================
Initialize
========================== */

loadDoctorProfile();

loadExpertise();

loadEducation();

loadMemberships();