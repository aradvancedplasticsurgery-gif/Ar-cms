/* ==========================================
   A.R. Plastic Surgery
   Media Library
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";

import {
    createDocument,
    getCollection,
    deleteDocument
} from "../firebase/firebase-db.js";

import {
    uploadFile,
    validateImage,
    validateDocument,
    deleteFile
} from "../firebase/firebase-storage.js";

protectPage();

/* ==========================
   DOM
========================== */

const mediaForm=document.getElementById("mediaForm");
const mediaFiles=document.getElementById("mediaFiles");
const mediaGrid=document.getElementById("mediaGrid");
const mediaSearch=document.getElementById("mediaSearch");

/* ==========================
   Upload
========================== */

mediaForm.addEventListener("submit",async(e)=>{

e.preventDefault();

const files=[...mediaFiles.files];

if(files.length===0){

alert("Please select files.");

return;

}

for(const file of files){

if(file.type.startsWith("image/")){

const valid=validateImage(file);

if(!valid.success){

alert(valid.message);

continue;

}

}else{

const valid=validateDocument(file);

if(!valid.success){

alert(valid.message);

continue;

}

}

const upload=await uploadFile(

"media",

file

);

await createDocument(

"media",

{

name:file.name,

url:upload.url,

storagePath:upload.path,

type:file.type,

size:file.size

}

);

}

alert("Upload completed.");

mediaForm.reset();

loadMedia();

});

/* ==========================
   Load Media
========================== */

async function loadMedia(){

const result=

await getCollection("media");

if(!result.success){

mediaGrid.innerHTML="No media found.";

return;

}

renderMedia(result.data);

}

/* ==========================
   Render
========================== */

function renderMedia(data){

mediaGrid.innerHTML="";

if(data.length===0){

mediaGrid.innerHTML="Library is empty.";

return;

}

data.forEach(file=>{

const preview=

file.type.startsWith("image/")

?`<img src="${file.url}" alt="${file.name}">`

:`<div class="empty-state">
📄 PDF
</div>`;

mediaGrid.innerHTML+=`

<div class="media-item">

${preview}

<div class="media-info">

<strong>${file.name}</strong>

<br>

<small>

${Math.round(file.size/1024)} KB

</small>

<br><br>

<button
class="btn btn-primary"
onclick="copyUrl('${file.url}')">

Copy URL

</button>

<button
class="btn btn-danger"
onclick="removeMedia('${file.id}','${file.storagePath}')">

Delete

</button>

</div>

</div>

`;

});

}

/* ==========================
   Search
========================== */

mediaSearch.addEventListener("input",async()=>{

const keyword=

mediaSearch.value.toLowerCase();

const result=

await getCollection("media");

if(!result.success) return;

const filtered=

result.data.filter(file=>

file.name.toLowerCase().includes(keyword)

);

renderMedia(filtered);

});

/* ==========================
   Copy URL
========================== */

window.copyUrl=async(url)=>{

await navigator.clipboard.writeText(url);

alert("URL copied.");

};

/* ==========================
   Delete
========================== */

window.removeMedia=

async(id,path)=>{

if(!confirm("Delete this file?"))

return;

await deleteFile(path);

await deleteDocument(

"media",

id

);

loadMedia();

};

/* ==========================
   Init
========================== */

loadMedia();