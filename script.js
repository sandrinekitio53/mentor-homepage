let menuBtn = document.querySelector(".menu");
let closeBtn = document.querySelector(".close");
let navbar = document.querySelector(".navs");

menuBtn.addEventListener("click", function() {
    navbar.style.display = 'block';
    menuBtn.style.display = 'none';
    closeBtn.style.display = "flex";
});
closeBtn.addEventListener("click", function() {
    navbar.style.display = 'none';
    menuBtn.style.display = 'flex';
    closeBtn.style.display = "none";
});
