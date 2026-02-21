function toggleMenu(){
  document.getElementById("sidebar").classList.toggle("active");
}

// CARROSSEL
let slides = document.querySelectorAll('.carousel img');
let index = 0;

function showSlide(){
  slides.forEach(img => img.classList.remove('active'));
  slides[index].classList.add('active');
  index = (index + 1) % slides.length;
}

if(slides.length > 0){
  setInterval(showSlide, 4000);
  showSlide();
}

// CORAÇÕES
function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 2) + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 500);