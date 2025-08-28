const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

const burger = document.querySelector(".about_burger");
const nav = document.querySelector(".abou_nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});
