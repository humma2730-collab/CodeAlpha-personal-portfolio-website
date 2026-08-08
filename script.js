// Mobile Menu

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    navbar.classList.toggle("show");
};

// Active Menu

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

    });

});

// Sticky Header

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("sticky", window.scrollY > 50);

});

// Scroll To Top

const scrollTop = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollTop.style.display = "flex";

    }else{

        scrollTop.style.display = "none";

    }

});