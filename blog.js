/* ==========================================
   A.R. Plastic Surgery
   Blog Manager
========================================== */

import { createDocument, getCollection, deleteDocument } from "../firebase/firebase-db.js";
import { uploadFile, validateImage } from "../firebase/firebase-storage.js";
import { protectPage } from "../firebase/firebase-auth.js";

protectPage();

/* ==========================================
   DOM
========================================== */

const blogForm = document.getElementById("blogForm");
const blogList = document.getElementById("blogList");
const searchInput = document.getElementById("searchBlog");

const title = document.getElementById("title");
const slug = document.getElementById("slug");
const featuredImage = document.getElementById("featuredImage");
const description = document.getElementById("description");
const content = document.getElementById("content");
const seoTitle = document.getElementById("seoTitle");
const seoKeywords = document.getElementById("seoKeywords");
const seoDescription = document.getElementById("seoDescription");
const status = document.getElementById("status");

/* ==========================================
   Slug Generator
========================================== */

title.addEventListener("input", () => {

    slug.value = title.value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g, "")
        .replace(/\s+/g, "-");

});

/* ==========================================
   Save Blog
========================================== */

blogForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    let imageUrl = "";

    if (featuredImage.files.length > 0) {

        const file = featuredImage.files[0];

        const validation = validateImage(file);

        if (!validation.success) {

            alert(validation.message);
            return;

        }

        const upload = await uploadFile("blogs", file);

        imageUrl = upload.url;

    }

    const result = await createDocument("blogs", {

        title: title.value.trim(),

        slug: slug.value.trim(),

        description: description.value.trim(),

        content: content.value.trim(),

        image: imageUrl,

        seoTitle: seoTitle.value.trim(),

        seoKeywords: seoKeywords.value.trim(),

        seoDescription: seoDescription.value.trim(),

        status: status.value

    });

    if (result.success) {

        alert("Blog saved successfully.");

        blogForm.reset();

        loadBlogs();

    }

});

/* ==========================================
   Load Blogs
========================================== */

async function loadBlogs() {

    const result = await getCollection("blogs");

    if (!result.success) {

        blogList.innerHTML = "<p>No blogs found.</p>";

        return;

    }

    renderBlogs(result.data);

}

/* ==========================================
   Render Blogs
========================================== */

function renderBlogs(data) {

    blogList.innerHTML = "";

    if (data.length === 0) {

        blogList.innerHTML = "<p>No blogs available.</p>";

        return;

    }

    data.forEach(blog => {

        blogList.innerHTML += `

        <div class="editor-card">

            <h3>${blog.title}</h3>

            <p>${blog.description}</p>

            <small>Status: ${blog.status}</small>

            <br><br>

            <button
                class="btn btn-danger"
                onclick="removeBlog('${blog.id}')">

                Delete

            </button>

        </div>

        `;

    });

}

/* ==========================================
   Search
========================================== */

searchInput.addEventListener("input", async () => {

    const result = await getCollection("blogs");

    if (!result.success) return;

    const keyword = searchInput.value.toLowerCase();

    const filtered = result.data.filter(blog =>

        blog.title.toLowerCase().includes(keyword) ||

        blog.description.toLowerCase().includes(keyword)

    );

    renderBlogs(filtered);

});

/* ==========================================
   Delete
========================================== */

window.removeBlog = async function(id) {

    if (!confirm("Delete this blog?")) return;

    await deleteDocument("blogs", id);

    loadBlogs();

};

/* ==========================================
   Init
========================================== */

loadBlogs();