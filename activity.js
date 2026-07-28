/* ==========================================
   A.R. Plastic Surgery
   Activity Logs
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import {
    createDocument,
    getCollection
} from "../firebase/firebase-db.js";

protectPage();

/* ==========================
   DOM
========================== */

const activityTable = document.getElementById("activityTable");
const searchLog = document.getElementById("searchLog");
const typeFilter = document.getElementById("typeFilter");
const dateFilter = document.getElementById("dateFilter");

let activities = [];

/* ==========================
   Load Logs
========================== */

async function loadActivities(){

const result = await getCollection("activityLogs");

if(!result.success){

activityTable.innerHTML=`
<tr>
<td colspan="5">
No activity available.
</td>
</tr>
`;

return;

}

activities=result.data;

renderActivities(activities);

}

/* ==========================
   Render
========================== */

function renderActivities(data){

activityTable.innerHTML="";

if(data.length===0){

activityTable.innerHTML=`
<tr>
<td colspan="5">
No matching records.
</td>
</tr>
`;

return;

}

data.sort((a,b)=>{

return new Date(b.createdAt)-new Date(a.createdAt);

});

data.forEach(log=>{

activityTable.innerHTML+=`

<tr>

<td>${log.createdAt||""}</td>

<td>${log.user||""}</td>

<td>${log.activity||""}</td>

<td>${log.module||""}</td>

<td>${log.status||"Success"}</td>

</tr>

`;

});

}

/* ==========================
   Search & Filter
========================== */

function applyFilters(){

const keyword = searchLog.value.toLowerCase();

const module = typeFilter.value;

const date = dateFilter.value;

const filtered = activities.filter(item=>{

const matchesKeyword =

(item.activity||"").toLowerCase().includes(keyword) ||

(item.user||"").toLowerCase().includes(keyword);

const matchesModule =

module==="" ||

item.module===module;

const matchesDate =

date==="" ||

(item.createdAt||"").startsWith(date);

return matchesKeyword &&
matchesModule &&
matchesDate;

});

renderActivities(filtered);

}

searchLog.addEventListener("input",applyFilters);

typeFilter.addEventListener("change",applyFilters);

dateFilter.addEventListener("change",applyFilters);

/* ==========================
   Export
========================== */

document
.getElementById("exportExcel")
.addEventListener("click",()=>{

alert("Excel export module will be connected.");

});

document
.getElementById("exportPDF")
.addEventListener("click",()=>{

alert("PDF export module will be connected.");

});

/* ==========================
   Global Logger
========================== */

export async function logActivity({

user,

activity,

module,

status="Success"

}){

await createDocument(

"activityLogs",

{

user,

activity,

module,

status,

createdAt:new Date().toISOString()

}

);

}

/* ==========================
   Initialize
========================== */

loadActivities();