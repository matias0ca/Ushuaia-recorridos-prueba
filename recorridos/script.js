const slides = document.querySelectorAll(".carrusel .slides img");
let current = 0;

function changeSlide() {
  slides[current].style.display = "none";
  current = (current + 1) % slides.length;
  slides[current].style.display = "block";
}

setInterval(changeSlide, 7000);