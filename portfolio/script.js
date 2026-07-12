/* ===========================
      MOBILE MENU
=========================== */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


/* ===========================
      DARK / LIGHT MODE
=========================== */

const themeBtn = document.getElementById("theme-btn");
const body = document.body;

themeBtn.addEventListener("click", () => {

    body.classList.toggle("light-theme");

    if(body.classList.contains("light-theme")){
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    else{
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});


/* ===========================
      TYPING EFFECT
=========================== */

const words = [
    "Machine Learning Enthusiast",
    "Frontend Developer",
    "UI/UX Learner",
    "Python Programmer",
    "Problem Solver"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    const current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0, letterIndex);

        letterIndex++;

        if(letterIndex > current.length){
            deleting = true;
            setTimeout(typeEffect,1000);
            return;
        }

    }else{

        typing.textContent = current.substring(0, letterIndex);

        letterIndex--;

        if(letterIndex < 0){
            deleting = false;
            wordIndex++;

            if(wordIndex >= words.length){
                wordIndex = 0;
            }
        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();


/* ===========================
      SCROLL TO TOP
=========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){
        topBtn.style.display="block";
    }
    else{
        topBtn.style.display="none";
    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/* ===========================
      CONTACT FORM
=========================== */

const form=document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});


/* ===========================
      ACTIVE NAVBAR
=========================== */

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


/* ===========================
      SCROLL REVEAL ANIMATION
=========================== */

const revealElements=document.querySelectorAll(

".project-card, .certificate-card, .skill, .stat-card, .timeline-item, .about-container"

);

function reveal(){

    revealElements.forEach(el=>{

        const windowHeight=window.innerHeight;

        const top=el.getBoundingClientRect().top;

        if(top<windowHeight-100){

            el.style.opacity="1";
            el.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(60px)";
    el.style.transition="all .8s ease";

});

window.addEventListener("scroll",reveal);

reveal();


/* ===========================
      NAVBAR SHADOW
=========================== */

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>50){

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";

    }else{

        header.style.boxShadow="none";

    }

});


/* ===========================
      IMAGE HOVER EFFECT
=========================== */

const profile=document.querySelector(".hero-right img");

if(profile){

profile.addEventListener("mouseenter",()=>{

profile.style.transform="scale(1.08) rotate(2deg)";

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="scale(1) rotate(0deg)";

});

}


/* ===========================
      PRELOADER
=========================== */

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});

document.body.style.opacity="0";

document.body.style.transition="opacity .8s";


/* ===========================
      PROJECT CARD EFFECT
=========================== */

const cards=document.querySelectorAll(".project-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

card.style.background=
`radial-gradient(circle at ${x}px ${y}px,#334155,#1e293b)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#1e293b";

});

});


/* ===========================
      END
=========================== */

console.log("Portfolio Loaded Successfully 🚀");