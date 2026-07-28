/* ==========================================
   A.R. Plastic Surgery
   Authentication Controller
   Version 1.0
========================================== */

import {

    login,
    redirectIfLoggedIn

} from "../firebase/firebase-auth.js";

/* ==========================
   DOM Elements
========================== */

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const loginMessage = document.getElementById("loginMessage");

const loginButton = loginForm ?
loginForm.querySelector("button[type='submit']") :
null;

/* ==========================
   Redirect Logged User
========================== */

redirectIfLoggedIn();

/* ==========================
   Hide Message
========================== */

function hideMessage(){

    loginMessage.classList.add("hidden");

    loginMessage.textContent = "";

}

/* ==========================
   Show Message
========================== */

function showMessage(message){

    loginMessage.textContent = message;

    loginMessage.classList.remove("hidden");

}

/* ==========================
   Loading State
========================== */

function setLoading(isLoading){

    if(!loginButton) return;

    loginButton.disabled = isLoading;

    loginButton.textContent = isLoading
    ? "Signing In..."
    : "Login";

}

/* ==========================
   Form Submit
========================== */

if(loginForm){

loginForm.addEventListener(

"submit",

async function(event){

event.preventDefault();

hideMessage();

const email =
emailInput.value.trim();

const password =
passwordInput.value.trim();

/* Validation */

if(email===""){

showMessage("Please enter your email address.");

emailInput.focus();

return;

}

if(password===""){

showMessage("Please enter your password.");

passwordInput.focus();

return;

}

setLoading(true);

const result =
await login(email,password);

setLoading(false);

if(result.success){

window.location.href =
"dashboard.html";

return;

}

switch(result.message){

case "Firebase: Error (auth/invalid-email).":

showMessage("Invalid email address.");

break;

case "Firebase: Error (auth/invalid-credential).":

showMessage("Incorrect email or password.");

break;

case "Firebase: Error (auth/user-disabled).":

showMessage("This account has been disabled.");

break;

case "Firebase: Error (auth/too-many-requests).":

showMessage("Too many attempts. Please try again later.");

break;

default:

showMessage(result.message);

}

}

);

}

/* ==========================
   Enter Key Support
========================== */

document.addEventListener(

"keydown",

function(event){

if(event.key==="Enter" && loginForm){

loginForm.requestSubmit();

}

}

);