/* ==========================================
   A.R. Plastic Surgery
   User Management
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import {
    getCollection
} from "../firebase/firebase-db.js";

protectPage();

/* ==========================
   DOM
========================== */

const userForm = document.getElementById("userForm");
const usersTable = document.getElementById("usersTable");
const searchUser = document.getElementById("searchUser");

/* ==========================
   Users
========================== */

let users = [];

/* ==========================
   Load Users
========================== */

async function loadUsers(){

const result = await getCollection("users");

if(!result.success){

usersTable.innerHTML=`

<tr>

<td colspan="6">

No users found

</td>

</tr>

`;

return;

}

users=result.data;

renderUsers(users);

}

/* ==========================
   Render
========================== */

function renderUsers(data){

usersTable.innerHTML="";

if(data.length===0){

usersTable.innerHTML=`

<tr>

<td colspan="6">

No matching users

</td>

</tr>

`;

return;

}

data.forEach(user=>{

usersTable.innerHTML+=`

<tr>

<td>${user.name||""}</td>

<td>${user.email||""}</td>

<td>${user.role||""}</td>

<td>${user.status||"Active"}</td>

<td>${user.lastLogin||"Never"}</td>

<td>

<button
class="btn btn-secondary"
onclick="editUser('${user.id}')">

Edit

</button>

<button
class="btn btn-warning"
onclick="disableUser('${user.id}')">

Disable

</button>

<button
class="btn btn-danger"
onclick="resetPassword('${user.email}')">

Reset Password

</button>

</td>

</tr>

`;

});

}

/* ==========================
   Search
========================== */

searchUser.addEventListener("input",()=>{

const keyword=searchUser.value.toLowerCase();

const filtered=users.filter(user=>{

return(

(user.name||"").toLowerCase().includes(keyword)||

(user.email||"").toLowerCase().includes(keyword)||

(user.role||"").toLowerCase().includes(keyword)

);

});

renderUsers(filtered);

});

/* ==========================
   Create User
========================== */

userForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert(

"User creation must be performed securely using a Firebase Admin backend."

);

});

/* ==========================
   Actions
========================== */

window.editUser=(id)=>{

alert(

"Edit user profile module coming in the next update."

);

};

window.disableUser=(id)=>{

alert(

"Disable user must be processed securely on the server."

);

};

window.resetPassword=(email)=>{

alert(

`Password reset should be sent securely for ${email}.`

);

};

/* ==========================
   Initialize
========================== */

loadUsers();