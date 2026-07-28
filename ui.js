/* ==========================================
   A.R. Plastic Surgery
   Shared Website UI
========================================== */

/* ==========================
Sticky Header
========================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

if(window.scrollY > 60){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});

/* ==========================
Mobile Navigation
========================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navbar.classList.toggle("show");

menuBtn.classList.toggle("active");

});

}

/* ==========================
Close Menu
========================== */

document.querySelectorAll(".navbar a").forEach(link=>{

link.addEventListener("click",()=>{

navbar.classList.remove("show");

});

});

/* ==========================
Active Navigation
========================== */

const currentPage = location.pathname.split("/").pop();

document.querySelectorAll(".navbar a").forEach(link=>{

const href = link.getAttribute("href");

if(href===currentPage){

link.classList.add("active");

}

});

/* ==========================
Back To Top
========================== */

const backTop=document.createElement("button");

backTop.innerHTML="↑";

backTop.id="backTop";

document.body.appendChild(backTop);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backTop.classList.add("show");

}else{

backTop.classList.remove("show");

}

});

backTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================
Smooth Scrolling
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

});

});

/* ==========================
Footer Year
========================== */

const year=document.getElementById("copyrightYear");

if(year){

year.textContent=new Date().getFullYear();

}

/* ==========================
Reveal Animation
========================== */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},

{

threshold:0.15

}

);

document.querySelectorAll(".reveal").forEach(item=>{

observer.observe(item);

});

/* ==========================
Image Lazy Fade
========================== */

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("load",()=>{

img.classList.add("loaded");

});

});

/* ==========================
Loading Screen
========================== */

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},500);

}

});
/*====================================
FLOATING CONTACT BUTTONS
====================================*/

const floatingButtons=`

<div class="floating-contact">

<a
href="https://wa.me/919182656866"
target="_blank"
class="float-btn whatsapp"
title="WhatsApp">

💬

</a>

<a
href="tel:+919182656866"
class="float-btn call"
title="Call">

📞

</a>

<a
href="https://www.instagram.com/aradvancedplasticsurgery?igsh=cGN0dnlqdzMybHRj"
target="_blank"
class="float-btn instagram"
title="Instagram">

📷

</a>

<a
href="https://sites.google.com/view/ar-plastic-surgery/home"
target="_blank"
class="float-btn review"
title="Google Review">

⭐

</a>

</div>

`;

document.body.insertAdjacentHTML("beforeend",floatingButtons);