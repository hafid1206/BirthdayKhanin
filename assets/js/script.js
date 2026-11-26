const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const slideCounter = document.getElementById("slideCounter");
const progressBar = document.getElementById("progressBar");
const startButton = document.getElementById("startButton");
const replayButton = document.getElementById("replayButton");
const musicButton = document.getElementById("musicButton");
const backgroundMusic = document.getElementById("backgroundMusic");

let currentSlide = 0;
let isChangingSlide = false;

function showSlide(index) {
  const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
  if (nextIndex === currentSlide && slides[currentSlide].classList.contains("active")) return;
  if (isChangingSlide) return;
  isChangingSlide = true;

  const oldSlide = slides[currentSlide];
  oldSlide.classList.add("leaving");

  window.setTimeout(() => {
    oldSlide.classList.remove("active", "leaving");
    currentSlide = nextIndex;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));

    prevButton.disabled = currentSlide === 0;
    nextButton.disabled = currentSlide === slides.length - 1;
    slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
    progressBar.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;

    document.querySelectorAll("video").forEach(video => {
      if (!slides[currentSlide].contains(video)) video.pause();
    });
    isChangingSlide = false;
  }, 180);
}

prevButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
startButton.addEventListener("click", () => showSlide(1));
replayButton.addEventListener("click", () => showSlide(0));

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

musicButton.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicButton.innerHTML = "<span>♫</span> Musik ON";
      musicButton.classList.add("is-playing");
    } catch (error) {
      musicButton.innerHTML = "<span>♫</span> Audio belum tersedia";
    }
  } else {
    backgroundMusic.pause();
    musicButton.innerHTML = "<span>♫</span> Musik OFF";
    musicButton.classList.remove("is-playing");
  }
});

// Dekorasi hati melayang; dibuat berkala dan dibersihkan setelah animasi selesai.
function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 15}px`;
  heart.style.setProperty("--duration", `${6 + Math.random() * 5}s`);
  heart.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
  document.body.appendChild(heart);
  window.setTimeout(() => heart.remove(), 11500);
}
window.setInterval(createFloatingHeart, 1300);

showSlide(0);


// Tahap 3: photo lightbox
const photoCards = Array.from(document.querySelectorAll(".photo-card"));
const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let activePhotoIndex = 0;
const photoData = photoCards.map(card => ({
  src: card.querySelector("img").getAttribute("src"),
  alt: card.querySelector("img").getAttribute("alt"),
  caption: card.querySelector(".photo-caption").textContent
}));

function renderLightboxPhoto() {
  const photo = photoData[activePhotoIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
  lightboxCounter.textContent = `${activePhotoIndex + 1} / ${photoData.length}`;
}

function openLightbox(index) {
  activePhotoIndex = index;
  renderLightboxPhoto();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  photoCards[activePhotoIndex]?.focus();
}

function changeLightboxPhoto(direction) {
  activePhotoIndex = (activePhotoIndex + direction + photoData.length) % photoData.length;
  renderLightboxPhoto();
}

photoCards.forEach((card, index) => {
  card.addEventListener("click", () => openLightbox(index));
});
lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => changeLightboxPhoto(-1));
lightboxNext.addEventListener("click", () => changeLightboxPhoto(1));

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") changeLightboxPhoto(-1);
  if (event.key === "ArrowRight") changeLightboxPhoto(1);
});
