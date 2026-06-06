// Typing effect
const typingText = document.getElementById("typing");

const roles = [
    "Software Developer",
    "Web Developer",
    "Android Developer",
    "React.js Developer"
];

let roleIndex = 0;
let charIndex = 0;

function typingEffect() {
    if (charIndex < roles[roleIndex].length) {
        typingText.innerHTML += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typingEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingText.innerHTML = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        roleIndex++;

        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }

        setTimeout(typingEffect, 300);
    }
}

typingEffect();


// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    for (let i = 0; i < revealElements.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = revealElements[i].getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            revealElements[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Mobile menu toggle
function toggleMenu() {
    const menuList = document.getElementById("menuList");
    menuList.classList.toggle("active");
}

function closeMenu() {
    const menuList = document.getElementById("menuList");
    menuList.classList.remove("active");
}


// Contact form message
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been received.");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}

