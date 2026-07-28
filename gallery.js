/* ==========================================
   A.R. Plastic Surgery
   Gallery Manager
========================================== */

import {
    protectPage
} from "../firebase/firebase-auth.js";

import {
    createDocument,
    getCollection,
    deleteDocument
} from "../firebase/firebase-db.js";

import {
    uploadFile,
    validateImage
} from "../firebase/firebase-storage.js";

protectPage();

/* ==========================
   DOM Elements
========================== */

const galleryForm = document.getElementById("galleryForm");
const galleryImages = document.getElementById("galleryImages");
const category = document.getElementById("category");
const imageType = document.getElementById("imageType");
const caption = document.getElementById("caption");
const galleryGrid = document.getElementById("galleryGrid");
const gallerySearch = document.getElementById("gallerySearch");

/* ==========================
   Upload Images
========================== */

galleryForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const files = [...galleryImages.files];

    if (files.length === 0) {

        alert("Please select images.");

        return;

    }

    for (const file of files) {

        const validation = validateImage(file);

        if (!validation.success) {

            alert(validation.message);

            return;

        }

        const upload = await uploadFile("gallery", file);

        await createDocument("gallery", {

            image: upload.url,

            storagePath: upload.path,

            caption: caption.value,

            category: category.value,

            imageType: imageType.value

        });

    }

    alert("Images uploaded successfully.");

    galleryForm.reset();

    loadGallery();

});

/* ==========================
   Load Gallery
========================== */

async function loadGallery() {

    const result = await getCollection("gallery");

    if (!result.success) {

        galleryGrid.innerHTML = "No images available.";

        return;

    }

    renderGallery(result.data);

}

/* ==========================
   Render Gallery
========================== */

function renderGallery(data) {

    galleryGrid.innerHTML = "";

    if (data.length === 0) {

        galleryGrid.innerHTML = "Gallery is empty.";

        return;

    }

    data.forEach(item => {

        galleryGrid.innerHTML += `

<div class="gallery-card">

<img src="${item.image}" alt="Gallery Image">

<div class="content">

<h4>${item.category}</h4>

<p>${item.caption || ""}</p>

<p>${item.imageType}</p>

<button
class="btn btn-danger"
onclick="deleteGallery('${item.id}')">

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

gallerySearch.addEventListener("input", async () => {

    const keyword = gallerySearch.value.toLowerCase();

    const result = await getCollection("gallery");

    if (!result.success) return;

    const filtered = result.data.filter(item =>

        item.category.toLowerCase().includes(keyword) ||

        (item.caption || "").toLowerCase().includes(keyword) ||

        item.imageType.toLowerCase().includes(keyword)

    );

    renderGallery(filtered);

});

/* ==========================
   Delete Image
========================== */

window.deleteGallery = async function(id) {

    if (!confirm("Delete this image?")) return;

    await deleteDocument("gallery", id);

    loadGallery();

};

/* ==========================
   Initialize
========================== */

loadGallery();