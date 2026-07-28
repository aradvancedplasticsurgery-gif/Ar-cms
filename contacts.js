/* ==========================================
   A.R. Plastic Surgery
   Contact Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
collection,
addDoc,
doc,
getDoc,
Timestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form=document.getElementById("contactForm");

const footer=document.getElementById("footerText");

const name=document.getElementById("name");
const email=document.getElementById("email");
const phone=document.getElementById("phone");
const subject=document.getElementById("subject");
const message=document.getElementById("message");

let sending=false;

/* ==========================
Footer
========================== */

async function loadFooter(){

try{

const snap=await getDoc(
doc(db,"website","content")
);

if(snap.exists()){

footer.textContent=snap.data().footerText||"";

}

}catch(err){

console.log(err);

}

}

/* ==========================
Contact Form
========================== */

form.addEventListener("submit",async(e)=>{

e.preventDefault();

if(sending) return;

sending=true;

try{

await addDoc(

collection(db,"contactMessages"),

{

name:name.value.trim(),

email:email.value.trim(),

phone:phone.value.trim(),

subject:subject.value.trim(),

message:message.value.trim(),

status:"New",

createdAt:Timestamp.now()

}

);

alert("Message sent successfully.");

const text=encodeURIComponent(

`Hello A.R. Plastic Surgery,

My Name: ${name.value}

Subject: ${subject.value}

${message.value}`

);

window.open(

`https://wa.me/919182656866?text=${text}`,

"_blank"

);

form.reset();

}catch(error){

console.error(error);

alert("Unable to send message.");

}

sending=false;

});

loadFooter();