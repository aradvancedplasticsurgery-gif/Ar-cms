/* ==========================================
   A.R. Plastic Surgery
   Firebase Configuration
   Version 1.0
========================================== */

/* ==========================
   Firebase SDK Imports
========================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

/* ==========================
   Firebase Configuration
========================== */

const firebaseConfig = {

    apiKey: "AIzaSyAEPUPAbjqMvvJRA0Pez_g3rL_csS9PQ4o",

    authDomain: "ar-queue-system.firebaseapp.com",

    projectId: "ar-queue-system",

    storageBucket: "ar-queue-system.firebasestorage.app",

    messagingSenderId: "820795329405",

    appId: "1:820795329405:web:67216e6a2dbf911a155a14"

};

/* ==========================
   Initialize Firebase
========================== */

const app = initializeApp(firebaseConfig);

/* ==========================
   Firebase Services
========================== */

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);

/* ==========================
   Export Services
========================== */

export {

    app,

    auth,

    db,

    storage

};