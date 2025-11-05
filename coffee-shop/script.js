const toggle = document.querySelector(".menu-toggle");
const closeBtn = document.querySelector(".close");
const mobileMenu = document.querySelector(".mobile-menu");

toggle.onclick = () => mobileMenu.classList.add("active");
closeBtn.onclick = () => mobileMenu.classList.remove("active");
