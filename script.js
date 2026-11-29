// Mobile Menu

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Typing Animation

const words = [
    "Web Developer",
    "Python Developer",
    "Full Stack Developer",
    "IT Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    let currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Custom Cursor

const customCursor = document.querySelector(".custom-cursor");

if (customCursor) {
    document.addEventListener("mousemove", function(event) {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });
}

// Contact Form Demo

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formStatus").textContent =
    "Thank you! Your message form was submitted.";

    this.reset();

});
