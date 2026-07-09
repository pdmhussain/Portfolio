/*==================================================
    P.D. Mahammad Hussain Portfolio
    script.js
===================================================*/

"use strict";

/*=========================================
  LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

});

/*=========================================
  MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.innerHTML = navLinks.classList.contains("active")
        ? "✕"
        : "☰";

});

/* Close menu after clicking link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = "☰";

    });

});

/*=========================================
  TYPEWRITER EFFECT
=========================================*/

const roles = [

    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "Web Developer"

];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeWriter() {

    const current = roles[roleIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeWriter, 1400);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeWriter, deleting ? 60 : 120);

}

typeWriter();

/*=========================================
  ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================================
  STICKY HEADER SHADOW
=========================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.boxShadow =
            "0 8px 25px rgba(0,0,0,.35)";

    } else {

        header.style.boxShadow = "none";

    }

});

/*=========================================
  BACK TO TOP BUTTON
=========================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================
  SCROLL REVEAL
=========================================*/

const hiddenElements = document.querySelectorAll(

    ".about-card,.skill-card,.project-card,.timeline-item,.card,.contact-container"

);

hiddenElements.forEach(el => {

    el.classList.add("hidden");

});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: .15

});

hiddenElements.forEach(el => {

    observer.observe(el);

});

/*=========================================
  SKILL CARD HOVER EFFECT
=========================================*/

document.querySelectorAll(".skill-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const x = e.offsetX;

        const y = e.offsetY;

        card.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(79,140,255,.18),
            rgba(255,255,255,.05))`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
            "rgba(255,255,255,.06)";

    });

});

/*=========================================
  PROJECT CARD ANIMATION
=========================================*/

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

/*=========================================
  CONTACT FORM
=========================================*/

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert(
        "Thank you for contacting me! This is a frontend demo. Backend integration can be added later."
    );

    form.reset();

});

/*=========================================
  HERO IMAGE PARALLAX
=========================================*/

window.addEventListener("mousemove", e => {

    const image = document.querySelector(".hero-image img");

    const x = (window.innerWidth / 2 - e.pageX) / 45;

    const y = (window.innerHeight / 2 - e.pageY) / 45;

    image.style.transform =
        `translate(${x}px,${y}px)`;

});

/*=========================================
  SMOOTH FADE FOR BUTTONS
=========================================*/

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transition = ".35s";

    });

});

/*=========================================
  CURRENT YEAR IN FOOTER (OPTIONAL)
=========================================*/

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} P.D. Mahammad Hussain. All Rights Reserved.`;

}

/*=========================================
  END
=========================================*/

console.log(
    "Portfolio Loaded Successfully 🚀"
);