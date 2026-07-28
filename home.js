/* ==========================================
   A.R. Plastic Surgery
   Homepage Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc,
collection,
query,
orderBy,
limit,
getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const heroTitle=document.getElementById("heroTitle");
const heroSubtitle=document.getElementById("heroSubtitle");

const aboutDescription=document.getElementById("aboutDescription");

const stat1=document.getElementById("stat1");
const stat2=document.getElementById("stat2");
const stat3=document.getElementById("stat3");
const stat4=document.getElementById("stat4");

const footerText=document.getElementById("footerText");

const servicesGrid=document.getElementById("servicesGrid");
const galleryGrid=document.getElementById("galleryGrid");
const blogGrid=document.getElementById("blogGrid");

/* ==========================
Loader
========================== */

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},500);

});

/* ==========================
Website Content
========================== */

async function loadWebsiteContent(){

try{

const snap=await getDoc(
doc(db,"website","content")
);

if(!snap.exists()) return;

const data=snap.data();

heroTitle.textContent=data.heroTitle||"A.R. Plastic Surgery";

heroSubtitle.textContent=data.heroSubtitle||"Premium Plastic & Cosmetic Surgery";

aboutDescription.textContent=data.aboutDescription||"";

footerText.textContent=data.footerText||"";

stat1.textContent=data.stat1||"0";

stat2.textContent=data.stat2||"0";

stat3.textContent=data.stat3||"0";

stat4.textContent=data.stat4||"0";

}catch(error){

console.error(error);

}

}

/* ==========================
Services
========================== */

async function loadServices(){

try{

const q=query(
collection(db,"services"),
orderBy("name")
);

const snapshot=await getDocs(q);

servicesGrid.innerHTML="";

snapshot.forEach(docItem=>{

const service=docItem.data();

servicesGrid.innerHTML+=`

<div class="service-card">

<h3>

${service.name}

</h3>

<p>

${service.description}

</p>

<a
href="services.html"
class="btn-primary">

Learn More

</a>

</div>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Gallery
========================== */

async function loadGallery(){

try{

const q=query(

collection(db,"gallery"),

orderBy("createdAt","desc"),

limit(6)

);

const snapshot=await getDocs(q);

galleryGrid.innerHTML="";

snapshot.forEach(docItem=>{

const image=docItem.data();

galleryGrid.innerHTML+=`

<img

loading="lazy"

src="${image.imageUrl}"

alt="${image.title}"

>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Latest Blogs
========================== */

async function loadBlogs(){

try{

const q=query(

collection(db,"blogs"),

orderBy("createdAt","desc"),

limit(3)

);

const snapshot=await getDocs(q);

blogGrid.innerHTML="";

snapshot.forEach(docItem=>{

const blog=docItem.data();

blogGrid.innerHTML+=`

<div class="service-card">

<img

src="${blog.coverImage}"

alt="${blog.title}"

style="width:100%;
height:220px;
object-fit:cover;
border-radius:15px;">

<br><br>

<h3>

${blog.title}

</h3>

<p>

${blog.excerpt}

</p>

<a

href="blog-details.html?id=${docItem.id}"

class="btn-primary">

Read Article

</a>

</div>

`;

});

}catch(error){

console.error(error);

}

}

/* ==========================
Counter Animation
========================== */

function animateCounter(element){

const target=parseInt(element.innerText);

if(isNaN(target)) return;

let count=0;

const speed=Math.max(10,target/80);

const timer=setInterval(()=>{

count+=Math.ceil(speed);

if(count>=target){

count=target;

clearInterval(timer);

}

element.innerText=count;

},20);

}

window.addEventListener("load",()=>{

setTimeout(()=>{

animateCounter(stat1);

animateCounter(stat2);

animateCounter(stat3);

},700);

});

/* ==========================
Mobile Menu
========================== */

const menuBtn=document.getElementById("menuBtn");

const navbar=document.querySelector(".navbar");

menuBtn.addEventListener("click",()=>{

navbar.classList.toggle("show");

});

/* ==========================
Initialize
========================== */

loadWebsiteContent();

loadServices();

loadGallery();

loadBlogs();