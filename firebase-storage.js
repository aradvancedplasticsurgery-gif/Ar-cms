/* ==========================================
   A.R. Plastic Surgery
   Firebase Storage
   Version 1.0
========================================== */

import { storage } from "./firebase-config.js";

import {

ref,
uploadBytesResumable,
getDownloadURL,
deleteObject

} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

/* ==========================
   Allowed File Types
========================== */

const allowedImageTypes=[

"image/jpeg",
"image/png",
"image/webp",
"image/jpg"

];

const allowedDocumentTypes=[

"application/pdf"

];

/* ==========================
   Maximum File Size
========================== */

const MAX_IMAGE_SIZE=5*1024*1024;

const MAX_DOCUMENT_SIZE=10*1024*1024;

/* ==========================
   Upload File
========================== */

export function uploadFile(

folder,
file,
progressCallback=null

){

return new Promise((resolve,reject)=>{

const extension=

file.name.split(".").pop();

const fileName=

`${Date.now()}-${crypto.randomUUID()}.${extension}`;

const storageRef=

ref(

storage,

`${folder}/${fileName}`

);

const uploadTask=

uploadBytesResumable(

storageRef,

file

);

uploadTask.on(

"state_changed",

(snapshot)=>{

const progress=

Math.round(

(snapshot.bytesTransferred/

snapshot.totalBytes)*100

);

if(progressCallback){

progressCallback(progress);

}

},

(error)=>{

console.error(error);

reject(error);

},

async()=>{

const downloadURL=

await getDownloadURL(

uploadTask.snapshot.ref

);

resolve({

success:true,

name:fileName,

url:downloadURL,

path:`${folder}/${fileName}`

});

}

);

});

}

/* ==========================
   Delete File
========================== */

export async function deleteFile(

filePath

){

try{

const fileRef=

ref(

storage,

filePath

);

await deleteObject(fileRef);

return{

success:true

};

}catch(error){

console.error(error);

return{

success:false,

message:error.message

};

}

}

/* ==========================
   Validate Image
========================== */

export function validateImage(file){

if(!allowedImageTypes.includes(file.type)){

return{

success:false,

message:"Only JPG, JPEG, PNG and WEBP images are allowed."

};

}

if(file.size>MAX_IMAGE_SIZE){

return{

success:false,

message:"Image size must not exceed 5 MB."

};

}

return{

success:true

};

}

/* ==========================
   Validate PDF
========================== */

export function validateDocument(file){

if(!allowedDocumentTypes.includes(file.type)){

return{

success:false,

message:"Only PDF files are allowed."

};

}

if(file.size>MAX_DOCUMENT_SIZE){

return{

success:false,

message:"PDF size must not exceed 10 MB."

};

}

return{

success:true

};

}