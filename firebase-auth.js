/* ==========================================
   A.R. Plastic Surgery
   Firebase Authentication
   Version 1.0
========================================== */

import { auth } from "./firebase-config.js";

import {

    signInWithEmailAndPassword,

    signOut,

    onAuthStateChanged

} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

/* ==========================
   Login
========================== */

export async function login(email,password){

    try{

        const userCredential=

        await signInWithEmailAndPassword(

            auth,

            email,

            password

        );

        return{

            success:true,

            user:userCredential.user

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
   Logout
========================== */

export async function logout(){

    try{

        await signOut(auth);

        window.location.href="login.html";

    }catch(error){

        console.error(error);

    }

}

/* ==========================
   Current User
========================== */

export function getCurrentUser(){

    return auth.currentUser;

}

/* ==========================
   Auth State Listener
========================== */

export function watchAuth(callback){

    return onAuthStateChanged(

        auth,

        callback

    );

}

/* ==========================
   Protect Admin Pages
========================== */

export function protectPage(){

    onAuthStateChanged(

        auth,

        (user)=>{

            const page=

            window.location.pathname

            .toLowerCase();

            const isLoginPage=

            page.endsWith("/login.html") ||

            page.endsWith("login.html");

            if(user){

                if(isLoginPage){

                    window.location.href="dashboard.html";

                }

                return;

            }

            if(!isLoginPage){

                window.location.href="login.html";

            }

        }

    );

}

/* ==========================
   Redirect If Logged In
========================== */

export function redirectIfLoggedIn(){

    onAuthStateChanged(

        auth,

        (user)=>{

            if(user){

                window.location.href="dashboard.html";

            }

        }

    );

}