/* ==========================================
   A.R. Plastic Surgery
   Blog Details Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc,
collection,
query,
where,
orderBy,
limit,
getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const articleTitle=document.getElementById("articleTitle");
const articleImage=document.getElementById("articleImage");
const articleContent=document.getElementById("articleContent");

const articleAuthor=document.getElementById("articleAuthor");
const articleDate=document.getElementById("articleDate");
const readingTime=document.getElementById("readingTime");

const breadcrumbTitle=document.getElementById("breadcrumbTitle");

const relatedBlogs=document.getElementById("relatedBlogs");

const footerText=document.getElementById("footerText");

/* ==========================
Get Blog ID
========================== */

const params=new URLSearchParams(window.location.search);

const blogId=params.get("id");

/* ==========================
Load Blog
========================== */

async function loadBlog(){

if(!blogId) return;

try{

const snap=await getDoc(doc(db,"blogs",blogId));

if(!snap.exists()){

articleTitle.textContent="Article Not Found";

return;

}

const blog=snap.data();

document.title=blog.title+" | A.R. Plastic Surgery";

articleTitle.textContent=blog.title;

breadcrumbTitle.textContent=blog.title;

articleImage.src=blog.coverImage;

articleImage.alt=blog.title;

articleContent.innerHTML=blog.content;

articleAuthor.textContent=blog.author||"A.R. Plastic Surgery";

articleDate.textContent=formatDate(blog.createdAt);

readingTime.textContent=calculateReadingTime(blog.content);

/* SEO */

document.getElementById("metaDescription").content=

blog.seoDescription||blog.excerpt||"";

document.getElementById("ogTitle").content=

blog.seoTitle||blog.title;

document.getElementById("ogDescription").content=

blog.seoDescription||blog.excerpt||"";

document.getElementById("ogImage").content=

blog.coverImage;

loadRelated(blog.category);

}catch(error){

console.error(error);

}

}

/* ==========================
Related Articles
========================== */

async function loadRelated(category){

const q=query(

collection(db,"blogs"),

where("status","==","Published"),

where("category","==",category),

orderBy("createdAt","desc"),

limit(3)

);

const snapshot=await getDocs(q);

relatedBlogs.innerHTML="";

snapshot.forEach(docItem=>{

if(docItem.id===blogId) return;

const blog=docItem.data();

relatedBlogs.innerHTML+=`

<div class="blog-card">

<img

src="${blog.coverImage}"

alt="${blog.title}">

<h3>

${blog.title}

</h3>

<p>

${blog.excerpt}

</p>

<a

href="blog-details.html?id=${docItem.id}"

class="btn-primary">

Read More

</a>

</div>

`;

});

}

/* ==========================
Share
========================== */

const currentURL=window.location.href;

document.getElementById("shareFacebook").onclick=()=>{

window.open(

"https://www.facebook.com/sharer/sharer.php?u="+

encodeURIComponent(currentURL)

);

};

document.getElementById("shareWhatsApp").onclick=()=>{

window.open(

"https://wa.me/?text="+

encodeURIComponent(currentURL)

);

};

document.getElementById("shareLinkedIn").onclick=()=>{

window.open(

"https://www.linkedin.com/sharing/share-offsite/?url="+

encodeURIComponent(currentURL)

);

};

document.getElementById("copyLink").onclick=async()=>{

await navigator.clipboard.writeText(currentURL);

alert("Link copied.");

};

/* ==========================
Footer
========================== */

async function loadFooter(){

const snap=await getDoc(

doc(db,"website","content")

);

if(snap.exists()){

footerText.textContent=

snap.data().footerText||"";

}

}

/* ==========================
Helpers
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

function calculateReadingTime(html){

const words=html.replace(/<[^>]+>/g,"").split(/\s+/).length;

const minutes=Math.max(1,Math.ceil(words/200));

return minutes+" min read";

}

/* ==========================
Initialize
========================== */

loadBlog();

loadFooter();