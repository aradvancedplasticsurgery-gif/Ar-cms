/* ==========================================
   A.R. Plastic Surgery
   Backup Manager
========================================== */

import { protectPage } from "../firebase/firebase-auth.js";
import {
    getCollection,
    createDocument
} from "../firebase/firebase-db.js";

protectPage();

/* ==========================
   DOM
========================== */

const createBackupBtn = document.getElementById("createBackup");
const downloadBackupBtn = document.getElementById("downloadBackup");
const restoreBackupBtn = document.getElementById("restoreBackup");
const restoreFile = document.getElementById("restoreFile");

const backupTable = document.getElementById("backupTable");
const lastBackup = document.getElementById("lastBackup");
const backupCount = document.getElementById("backupCount");
const backupStatus = document.getElementById("backupStatus");

/* ==========================
   Collections
========================== */

const collections = [
    "appointments",
    "blogs",
    "gallery",
    "media",
    "contacts",
    "website",
    "settings"
];

let backupData = {};

/* ==========================
   Create Backup
========================== */

createBackupBtn.addEventListener("click", async () => {

    backupStatus.textContent = "Creating...";

    backupData = {};

    for (const name of collections) {

        const result = await getCollection(name);

        backupData[name] = result.success ? result.data : [];

    }

    backupData.createdAt = new Date().toISOString();

    await createDocument("backups", {

        createdAt: backupData.createdAt,
        collections: collections.length,
        status: "Completed"

    });

    lastBackup.textContent =
        new Date(backupData.createdAt).toLocaleString();

    backupStatus.textContent = "Completed";

    loadHistory();

    alert("Backup created successfully.");

});

/* ==========================
   Download Backup
========================== */

downloadBackupBtn.addEventListener("click", () => {

    if (!backupData.createdAt) {

        alert("Create a backup first.");

        return;

    }

    const blob = new Blob(

        [JSON.stringify(backupData, null, 2)],

        {

            type: "application/json"

        }

    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download =
        `backup-${Date.now()}.json`;

    link.click();

});

/* ==========================
   Restore
========================== */

restoreBackupBtn.addEventListener("click", () => {

    restoreFile.click();

});

restoreFile.addEventListener("change", async e => {

    const file = e.target.files[0];

    if (!file) return;

    const text = await file.text();

    const json = JSON.parse(text);

    console.log(json);

    alert(
        "Backup file loaded. Restore implementation can now process the imported data."
    );

});

/* ==========================
   History
========================== */

async function loadHistory() {

    const result = await getCollection("backups");

    if (!result.success) {

        backupTable.innerHTML =
            "<tr><td colspan='3'>No backup history</td></tr>";

        backupCount.textContent = "0";

        return;

    }

    backupCount.textContent =
        result.data.length;

    backupTable.innerHTML = "";

    result.data.forEach(item => {

        backupTable.innerHTML += `

<tr>

<td>${new Date(item.createdAt)
.toLocaleString()}</td>

<td>${item.collections}</td>

<td>${item.status}</td>

</tr>

`;

    });

}

/* ==========================
   Initialize
========================== */

loadHistory();