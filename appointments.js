/* ==========================================
   A.R. Plastic Surgery
   Appointment Manager
========================================== */

import {
    protectPage
} from "../firebase/firebase-auth.js";

import {
    getCollection,
    updateDocument,
    deleteDocument
} from "../firebase/firebase-db.js";

protectPage();

/* ==========================
   DOM
========================== */

const appointmentTable =
document.getElementById("appointmentTable");

const searchInput =
document.getElementById("appointmentSearch");

const totalAppointments =
document.getElementById("totalAppointments");

const pendingAppointments =
document.getElementById("pendingAppointments");

const confirmedAppointments =
document.getElementById("confirmedAppointments");

const completedAppointments =
document.getElementById("completedAppointments");

/* ==========================
   Load Appointments
========================== */

async function loadAppointments(){

const result =
await getCollection("appointments");

if(!result.success){

appointmentTable.innerHTML=
"<tr><td colspan='6'>No appointments found.</td></tr>";

return;

}

updateStatistics(result.data);

renderAppointments(result.data);

}

/* ==========================
   Statistics
========================== */

function updateStatistics(data){

totalAppointments.textContent =
data.length;

pendingAppointments.textContent =
data.filter(item=>item.status==="Pending").length;

confirmedAppointments.textContent =
data.filter(item=>item.status==="Confirmed").length;

completedAppointments.textContent =
data.filter(item=>item.status==="Completed").length;

}

/* ==========================
   Render Table
========================== */

function renderAppointments(data){

appointmentTable.innerHTML="";

if(data.length===0){

appointmentTable.innerHTML=
"<tr><td colspan='6'>No records found.</td></tr>";

return;

}

data.forEach(item=>{

appointmentTable.innerHTML+=`

<tr>

<td>${item.name||""}</td>

<td>${item.mobile||""}</td>

<td>${item.date||""}</td>

<td>${item.time||""}</td>

<td>

<select
onchange="changeStatus('${item.id}',this.value)">

<option value="Pending"
${item.status==="Pending"?"selected":""}>

Pending

</option>

<option value="Confirmed"
${item.status==="Confirmed"?"selected":""}>

Confirmed

</option>

<option value="Completed"
${item.status==="Completed"?"selected":""}>

Completed

</option>

<option value="Cancelled"
${item.status==="Cancelled"?"selected":""}>

Cancelled

</option>

</select>

</td>

<td>

<button
class="btn btn-danger"
onclick="removeAppointment('${item.id}')">

Delete

</button>

</td>

</tr>

`;

});

}

/* ==========================
   Search
========================== */

searchInput.addEventListener("input",async()=>{

const keyword =
searchInput.value.toLowerCase();

const result =
await getCollection("appointments");

if(!result.success) return;

const filtered =
result.data.filter(item=>

(item.name||"")
.toLowerCase()
.includes(keyword)

||

(item.mobile||"")
.toLowerCase()
.includes(keyword)

);

renderAppointments(filtered);

});

/* ==========================
   Update Status
========================== */

window.changeStatus =
async(id,status)=>{

await updateDocument(

"appointments",

id,

{

status:status

}

);

loadAppointments();

};

/* ==========================
   Delete
========================== */

window.removeAppointment =
async(id)=>{

if(!confirm("Delete appointment?"))

return;

await deleteDocument(

"appointments",

id

);

loadAppointments();

};

/* ==========================
   Initialize
========================== */

loadAppointments();