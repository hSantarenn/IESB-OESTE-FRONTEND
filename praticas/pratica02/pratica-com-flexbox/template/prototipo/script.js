
const images = document.querySelectorAll(".carousel-banner img");
let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

// Inicializa
showImage(currentIndex);

// Troca automática a cada 5 segundos
setInterval(nextSlide, 5000);
