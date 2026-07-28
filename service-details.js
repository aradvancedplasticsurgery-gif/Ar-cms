/* ==========================================
   A.R. Plastic Surgery
   Service Details
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const title=document.getElementById("serviceTitle");
const subtitle=document.getElementById("serviceSubtitle");
const image=document.getElementById("serviceImage");
const description=document.getElementById("serviceDescription");
const benefits=document.getElementById("serviceBenefits");
const recovery=document.getElementById("serviceRecovery");
const faq=document.getElementById("serviceFaq");
const footer=document.getElementById("footerText");

/* ==========================
Get URL Parameter
========================== */

const params=new URLSearchParams(window.location.search);

const id=params.get("id");

/* ==========================
Load Service
========================== */

async function loadService(){

if(!id){

title.textContent="Treatment Not Found";

return;

}

try{

const snap=await getDoc(

doc(db,"services",id)

);

if(!snap.exists()){

title.textContent="Treatment Not Found";

return;

}

const data=snap.data();

document.title=data.name+" | A.R. Plastic Surgery";

title.textContent=data.name;

subtitle.textContent=data.shortDescription || "";

image.src=data.image || "assets/images/default-service.jpg";

image.alt=data.name;

description.innerHTML=data.description || "";

recovery.textContent=data.recovery || "Consult the doctor for recovery details.";

/* Benefits */

benefits.innerHTML="";

if(Array.isArray(data.benefits)){

data.benefits.forEach(item=>{

benefits.innerHTML+=`

<li>✔ ${item}</li>

`;

});

}

/* FAQ */

faq.innerHTML=data.faq || "<p>No FAQs available.</p>";

}catch(error){

console.error(error);

title.textContent="Unable to load treatment.";

}

}

/* ==========================
Footer
========================== */

async function loadFooter(){

try{

const snap=await getDoc(

doc(db,"website","content")

);

if(snap.exists()){

footer.textContent=snap.data().footerText || "";

}

}catch(error){

console.error(error);

}

}

/* ==========================
Initialize
========================== */

loadService();

loadFooter();