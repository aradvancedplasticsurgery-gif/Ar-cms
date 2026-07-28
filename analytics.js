/* ==========================================
   A.R. Plastic Surgery
   Analytics Dashboard
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import { getCollection } from "../firebase/firebase-db.js";

protectPage();

/* ==========================
   DOM
========================== */

const totalVisitors = document.getElementById("totalVisitors");
const appointments = document.getElementById("appointments");
const blogs = document.getElementById("blogs");
const galleryImages = document.getElementById("galleryImages");
const doctorViews = document.getElementById("doctorViews");
const contacts = document.getElementById("contacts");

const pageTable = document.getElementById("pageTable");

/* ==========================
   Dashboard Statistics
========================== */

async function loadDashboard() {

const appointmentData = await getCollection("appointments");
const blogData = await getCollection("blogs");
const galleryData = await getCollection("gallery");
const contactData = await getCollection("contacts");

appointments.textContent =
appointmentData.success ? appointmentData.data.length : 0;

blogs.textContent =
blogData.success ? blogData.data.length : 0;

galleryImages.textContent =
galleryData.success ? galleryData.data.length : 0;

contacts.textContent =
contactData.success ? contactData.data.length : 0;

/* Temporary values until visitor tracking is enabled */

totalVisitors.textContent = "0";
doctorViews.textContent = "0";

}

/* ==========================
   Traffic Chart
========================== */

const ctx = document
.getElementById("trafficChart")
.getContext("2d");

new Chart(ctx,{

type:"line",

data:{

labels:[
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],

datasets:[{

label:"Visitors",

data:[0,0,0,0,0,0,0],

fill:false,

borderWidth:3,

tension:.35

}]

},

options:{

responsive:true,

maintainAspectRatio:true

}

});

/* ==========================
   Top Pages
========================== */

function loadTopPages(){

pageTable.innerHTML=`

<tr>

<td>Home</td>

<td>0</td>

</tr>

<tr>

<td>Hair Transplant</td>

<td>0</td>

</tr>

<tr>

<td>Gallery</td>

<td>0</td>

</tr>

<tr>

<td>Blog</td>

<td>0</td>

</tr>

`;

}

/* ==========================
   Export
========================== */

document
.getElementById("excelBtn")
.addEventListener("click",()=>{

alert("Excel export will be enabled in the reporting module.");

});

document
.getElementById("pdfBtn")
.addEventListener("click",()=>{

alert("PDF export will be enabled in the reporting module.");

});

/* ==========================
   Initialize
========================== */

loadDashboard();

loadTopPages();