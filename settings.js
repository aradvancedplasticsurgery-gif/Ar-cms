/* ==========================================
   A.R. Plastic Surgery
   Website Settings
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";

import {
    db
} from "../firebase/firebase-config.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
    uploadFile,
    validateImage
} from "../firebase/firebase-storage.js";

protectPage();

/* ==========================
   DOM
========================== */

const form = document.getElementById("settingsForm");

const clinicName = document.getElementById("clinicName");
const doctorName = document.getElementById("doctorName");
const phone = document.getElementById("phone");
const whatsapp = document.getElementById("whatsapp");
const email = document.getElementById("email");
const maps = document.getElementById("maps");
const address = document.getElementById("address");

const instagram = document.getElementById("instagram");
const facebook = document.getElementById("facebook");
const youtube = document.getElementById("youtube");
const linkedin = document.getElementById("linkedin");

const logo = document.getElementById("logo");
const favicon = document.getElementById("favicon");

/* ==========================
   Load Settings
========================== */

async function loadSettings(){

    const ref = doc(db,"settings","general");

    const snap = await getDoc(ref);

    if(!snap.exists()) return;

    const data = snap.data();

    clinicName.value = data.clinicName || "";
    doctorName.value = data.doctorName || "";
    phone.value = data.phone || "";
    whatsapp.value = data.whatsapp || "";
    email.value = data.email || "";
    maps.value = data.maps || "";
    address.value = data.address || "";

    instagram.value = data.instagram || "";
    facebook.value = data.facebook || "";
    youtube.value = data.youtube || "";
    linkedin.value = data.linkedin || "";

}

/* ==========================
   Save
========================== */

form.addEventListener("submit",async(e)=>{

e.preventDefault();

let logoUrl="";
let faviconUrl="";

/* Logo */

if(logo.files.length){

const valid=validateImage(logo.files[0]);

if(!valid.success){

alert(valid.message);

return;

}

const upload=await uploadFile(
"branding",
logo.files[0]
);

logoUrl=upload.url;

}

/* Favicon */

if(favicon.files.length){

const valid=validateImage(favicon.files[0]);

if(!valid.success){

alert(valid.message);

return;

}

const upload=await uploadFile(
"branding",
favicon.files[0]
);

faviconUrl=upload.url;

}

/* Save */

await setDoc(

doc(db,"settings","general"),

{

clinicName:clinicName.value,

doctorName:doctorName.value,

phone:phone.value,

whatsapp:whatsapp.value,

email:email.value,

maps:maps.value,

address:address.value,

instagram:instagram.value,

facebook:facebook.value,

youtube:youtube.value,

linkedin:linkedin.value,

logo:logoUrl,

favicon:faviconUrl,

updatedAt:serverTimestamp()

},

{

merge:true

}

);

alert("Settings Saved Successfully.");

});

/* ==========================
Init
========================== */

loadSettings();