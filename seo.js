/* ==========================================
   A.R. Plastic Surgery
   SEO Manager
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import { db } from "../firebase/firebase-config.js";

import {
doc,
getDoc,
setDoc,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
uploadFile
} from "../firebase/firebase-storage.js";

protectPage();

/* =============================
DOM
============================= */

const seoForm=document.getElementById("seoForm");

const siteTitle=document.getElementById("siteTitle");
const metaDescription=document.getElementById("metaDescription");
const keywords=document.getElementById("keywords");
const canonical=document.getElementById("canonical");

const ogTitle=document.getElementById("ogTitle");
const ogDescription=document.getElementById("ogDescription");
const ogImage=document.getElementById("ogImage");

const twitterCard=document.getElementById("twitterCard");
const twitterImage=document.getElementById("twitterImage");

const clinicType=document.getElementById("clinicType");
const businessName=document.getElementById("businessName");

/* =============================
Load
============================= */

async function loadSEO(){

const ref=doc(db,"settings","seo");

const snap=await getDoc(ref);

if(!snap.exists()) return;

const data=snap.data();

siteTitle.value=data.siteTitle||"";
metaDescription.value=data.metaDescription||"";
keywords.value=data.keywords||"";
canonical.value=data.canonical||"";

ogTitle.value=data.ogTitle||"";
ogDescription.value=data.ogDescription||"";

twitterCard.value=data.twitterCard||"summary_large_image";

clinicType.value=data.clinicType||"Plastic Surgery Clinic";
businessName.value=data.businessName||"";

}

/* =============================
Save
============================= */

seoForm.addEventListener("submit",async(e)=>{

e.preventDefault();

let ogImageUrl="";
let twitterImageUrl="";

if(ogImage.files.length){

const upload=await uploadFile(
"seo",
ogImage.files[0]
);

ogImageUrl=upload.url;

}

if(twitterImage.files.length){

const upload=await uploadFile(
"seo",
twitterImage.files[0]
);

twitterImageUrl=upload.url;

}

await setDoc(

doc(db,"settings","seo"),

{

siteTitle:siteTitle.value,

metaDescription:metaDescription.value,

keywords:keywords.value,

canonical:canonical.value,

ogTitle:ogTitle.value,

ogDescription:ogDescription.value,

ogImage:ogImageUrl,

twitterCard:twitterCard.value,

twitterImage:twitterImageUrl,

clinicType:clinicType.value,

businessName:businessName.value,

updatedAt:serverTimestamp()

},

{

merge:true

}

);

alert("SEO settings saved successfully.");

});

loadSEO();