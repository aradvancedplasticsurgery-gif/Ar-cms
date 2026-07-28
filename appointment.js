/* ==========================================
   A.R. Plastic Surgery
   Appointment Controller
========================================== */

import { db } from "../firebase/firebase-config.js";

import {
collection,
addDoc,
getDocs,
query,
orderBy,
Timestamp,
where,
limit,
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
DOM
========================== */

const form=document.getElementById("appointmentForm");

const name=document.getElementById("name");
const phone=document.getElementById("phone");
const email=document.getElementById("email");
const date=document.getElementById("date");
const service=document.getElementById("service");
const message=document.getElementById("message");

const footerText=document.getElementById("footerText");

let submitting=false;

/* ==========================
Load Treatments
========================== */

async function loadTreatments(){

try{

const q=query(

collection(db,"services"),

orderBy("name")

);

const snapshot=await getDocs(q);

snapshot.forEach(item=>{

const treatment=item.data();

service.innerHTML+=`

<option value="${treatment.name}">

${treatment.name}

</option>

`;

});

}catch(error){

console.error(error);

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

footerText.textContent=

snap.data().footerText || "";

}

}catch(error){

console.error(error);

}

}

/* ==========================
Duplicate Check
========================== */

async function duplicateAppointment(){

const q=query(

collection(db,"appointments"),

where("phone","==",phone.value.trim()),

where("date","==",date.value),

limit(1)

);

const snapshot=await getDocs(q);

return !snapshot.empty;

}

/* ==========================
Submit
========================== */

form.addEventListener("submit",async(e)=>{

e.preventDefault();

if(submitting) return;

submitting=true;

try{

const exists=await duplicateAppointment();

if(exists){

alert("You already have an appointment for this date.");

submitting=false;

return;

}

await addDoc(

collection(db,"appointments"),

{

name:name.value.trim(),

phone:phone.value.trim(),

email:email.value.trim(),

service:service.value,

message:message.value.trim(),

date:date.value,

status:"Pending",

createdAt:Timestamp.now()

}

);

alert("Appointment booked successfully.");

const whatsappNumber="919182656866";

const text=encodeURIComponent(

`Hello AR Plastic Surgery,

I have booked an appointment.

Name: ${name.value}
Mobile: ${phone.value}
Treatment: ${service.value}
Preferred Date: ${date.value}`

);

window.open(

`https://wa.me/${whatsappNumber}?text=${text}`,

"_blank"

);

form.reset();

}catch(error){

console.error(error);

alert("Unable to book appointment.");

}

submitting=false;

});

/* ==========================
Minimum Date
========================== */

date.min=new Date()

.toISOString()

.split("T")[0];

/* ==========================
Initialize
========================== */

loadTreatments();

loadFooter();