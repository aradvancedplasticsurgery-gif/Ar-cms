/* ==========================================
   A.R. Plastic Surgery
   Blog Editor
========================================== */

import {
    createDocument,
    updateDocument
} from "../firebase/firebase-db.js";

import {
    uploadFile,
    validateImage
} from "../firebase/firebase-storage.js";

import {
    protectPage
} from "../firebase/firebase-auth.js";

protectPage();

/* ==========================
   DOM
========================== */

const title=document.getElementById("blogTitle");
const editor=document.getElementById("editor");
const image=document.getElementById("featuredImage");

const seoTitle=document.getElementById("seoTitle");
const seoKeywords=document.getElementById("seoKeywords");
const seoDescription=document.getElementById("seoDescription");

const wordCount=document.getElementById("wordCount");
const characterCount=document.getElementById("characterCount");
const readingTime=document.getElementById("readingTime");
const seoScore=document.getElementById("seoScore");

const saveButton=document.getElementById("saveBlog");
const publishButton=document.getElementById("publishBlog");

/* ==========================
   Statistics
========================== */

function updateStatistics(){

const text=editor.value.trim();

const words=text.length
?text.split(/\s+/).length
:0;

const chars=text.length;

const minutes=Math.max(1,Math.ceil(words/200));

wordCount.textContent=words;

characterCount.textContent=chars;

readingTime.textContent=minutes+" min";

calculateSEO(words);

}

/* ==========================
SEO Score
========================== */

function calculateSEO(words){

let score=0;

if(title.value.length>20)
score+=20;

if(words>=300)
score+=30;

if(seoTitle.value.length>20)
score+=20;

if(seoDescription.value.length>80)
score+=20;

if(seoKeywords.value.length>5)
score+=10;

seoScore.textContent=score+"%";

}

/* ==========================
Auto SEO Title
========================== */

title.addEventListener("input",()=>{

if(seoTitle.value===""){

seoTitle.value=title.value;

}

updateStatistics();

});

editor.addEventListener("input",updateStatistics);

seoTitle.addEventListener("input",updateStatistics);

seoDescription.addEventListener("input",updateStatistics);

seoKeywords.addEventListener("input",updateStatistics);

/* ==========================
Save Draft
========================== */

saveButton.addEventListener("click",async()=>{

await saveBlog("draft");

});

/* ==========================
Publish
========================== */

publishButton.addEventListener("click",async()=>{

await saveBlog("published");

});

/* ==========================
Save Blog
========================== */

async function saveBlog(status){

let imageUrl="";

if(image.files.length){

const validation=

validateImage(image.files[0]);

if(!validation.success){

alert(validation.message);

return;

}

const upload=

await uploadFile(

"blogs",

image.files[0]

);

imageUrl=upload.url;

}

const data={

title:title.value,

content:editor.value,

image:imageUrl,

seoTitle:seoTitle.value,

seoKeywords:seoKeywords.value,

seoDescription:seoDescription.value,

status:status

};

const result=

await createDocument(

"blogs",

data

);

if(result.success){

alert(

status==="published"

?"Blog Published"

:"Draft Saved"

);

}

}

/* ==========================
Init
========================== */

updateStatistics();