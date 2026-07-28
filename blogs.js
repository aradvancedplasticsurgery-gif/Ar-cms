/* ==========================================
   A.R. Plastic Surgery
   Blog Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
collection,
query,
where,
orderBy,
getDocs,
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const blogGrid=document.getElementById("blogGrid");
const searchInput=document.getElementById("blogSearch");
const footerText=document.getElementById("footerText");

let blogs=[];

/* ==========================
Load Blogs
========================== */

async function loadBlogs(){

try{

const q=query(

collection(db,"blogs"),

where("status","==","Published"),

orderBy("createdAt","desc")

);

const snapshot=await getDocs(q);

blogs=[];

snapshot.forEach(docItem=>{

blogs.push({

id:docItem.id,

...docItem.data()

});

});

renderBlogs(blogs);

}catch(error){

console.error(error);

}

}

/* ==========================
Render Blogs
========================== */

function renderBlogs(data){

blogGrid.innerHTML="";

if(data.length===0){

blogGrid.innerHTML=`

<div class="glass-card">

<h2>

No Articles Available

</h2>

<p>

Articles published from the Admin CMS will appear here.

</p>

</div>

`;

return;

}

data.forEach(blog=>{

blogGrid.innerHTML+=`

<article class="blog-card reveal">

<img

src="${blog.coverImage}"

alt="${blog.title}"

loading="lazy">

<div class="blog-content">

<span class="blog-category">

${blog.category}

</span>

<h2>

${blog.title}

</h2>

<p>

${blog.excerpt}

</p>

<div class="blog-meta">

<span>

${blog.author || "A.R. Plastic Surgery"}

</span>

<span>

${formatDate(blog.createdAt)}

</span>

</div>

<a

href="blog-details.html?id=${blog.id}"

class="btn-primary">

Read More

</a>

</div>

</article>

`;

});

}

/* ==========================
Search
========================== */

searchInput.addEventListener("input",()=>{

const keyword=searchInput.value.toLowerCase();

const filtered=blogs.filter(blog=>{

return(

(blog.title||"").toLowerCase().includes(keyword)||

(blog.category||"").toLowerCase().includes(keyword)||

(blog.excerpt||"").toLowerCase().includes(keyword)

);

});

renderBlogs(filtered);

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

renderBlogs(blogs);

return;

}

const filtered=blogs.filter(blog=>

blog.category===category

);

renderBlogs(filtered);

});

});

/* ==========================
Footer
========================== */

async function loadFooter(){

try{

const snap=await getDoc(

doc(db,"website","content")

);

if(!snap.exists()) return;

footerText.textContent=

snap.data().footerText ||

"A.R. Plastic Surgery";

}catch(error){

console.error(error);

}

}

/* ==========================
Date Formatter
========================== */

function formatDate(timestamp){

if(!timestamp) return "";

if(timestamp.seconds){

return new Date(

timestamp.seconds*1000

).toLocaleDateString();

}

return new Date(timestamp)

.toLocaleDateString();

}

/* ==========================
Initialize
========================== */

loadBlogs();

loadFooter();