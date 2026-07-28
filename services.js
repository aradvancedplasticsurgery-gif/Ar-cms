/* ==========================================
   A.R. Plastic Surgery
   Services Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
collection,
query,
orderBy,
getDocs,
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM Elements
========================== */

const servicesGrid=document.getElementById("servicesGrid");
const searchBox=document.getElementById("serviceSearch");
const footerText=document.getElementById("footerText");
const faqContainer=document.getElementById("faqContainer");

let services=[];

/* ==========================
Load Services
========================== */

async function loadServices(){

try{

const q=query(

collection(db,"services"),

orderBy("name")

);

const snapshot=await getDocs(q);

services=[];

snapshot.forEach(docItem=>{

services.push({

id:docItem.id,

...docItem.data()

});

});

renderServices(services);

}catch(error){

console.error(error);

}

}

/* ==========================
Render Services
========================== */

function renderServices(data){

servicesGrid.innerHTML="";

if(data.length===0){

servicesGrid.innerHTML=`

<div class="glass-card">

<h3>

No treatments found

</h3>

</div>

`;

return;

}

data.forEach(service=>{

servicesGrid.innerHTML+=`

<div class="service-card reveal">

<img

src="${service.image || 'assets/service-placeholder.jpg'}"

alt="${service.name}"

loading="lazy">

<h3>

${service.name}

</h3>

<p>

${service.shortDescription || ""}

</p>

<div class="service-meta">

<span>

${service.category || ""}

</span>

</div>

<a

href="service-details.html?id=${service.id}"

class="btn-primary">

Learn More

</a>

</div>

`;

});

}

/* ==========================
Search
========================== */

searchBox.addEventListener("input",()=>{

const keyword=searchBox.value.toLowerCase();

const filtered=services.filter(service=>{

return (

(service.name || "").toLowerCase().includes(keyword) ||

(service.shortDescription || "").toLowerCase().includes(keyword) ||

(service.category || "").toLowerCase().includes(keyword)

);

});

renderServices(filtered);

});

/* ==========================
Category Filter
========================== */

document.querySelectorAll("[data-category]").forEach(button=>{

button.addEventListener("click",()=>{

document.querySelectorAll("[data-category]").forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const category=button.dataset.category;

if(category==="all"){

renderServices(services);

return;

}

const filtered=services.filter(item=>

item.category===category

);

renderServices(filtered);

});

});

/* ==========================
Load FAQs
========================== */

async function loadFaqs(){

try{

const q=query(

collection(db,"faqs"),

orderBy("order")

);

const snapshot=await getDocs(q);

faqContainer.innerHTML="";

snapshot.forEach(docItem=>{

const faq=docItem.data();

faqContainer.innerHTML+=`

<div class="faq-item">

<button class="faq-question">

${faq.question}

</button>

<div class="faq-answer">

<p>

${faq.answer}

</p>

</div>

</div>

`;

});

activateFaq();

}catch(error){

console.error(error);

}

}

/* ==========================
FAQ Toggle
========================== */

function activateFaq(){

document.querySelectorAll(".faq-question").forEach(button=>{

button.addEventListener("click",()=>{

button.classList.toggle("open");

const answer=button.nextElementSibling;

if(answer.style.maxHeight){

answer.style.maxHeight=null;

}else{

answer.style.maxHeight=

answer.scrollHeight+"px";

}

});

});

}

/* ==========================
Footer
========================== */

async function loadFooter(){

try{

const snap=await getDoc(

doc(db,"website","content")

);

if(!snap.exists()) return;

const data=snap.data();

footerText.textContent=

data.footerText ||

"A.R. Plastic Surgery";

}catch(error){

console.error(error);

}

}

/* ==========================
Initialize
========================== */

loadServices();

loadFaqs();

loadFooter();