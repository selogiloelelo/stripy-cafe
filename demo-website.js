const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

openMenu.addEventListener("click", function() {
  menuOverlay.classList.add("active");
});

closeMenu.addEventListener("click", function() {
  menuOverlay.classList.remove("active");
});

const navMenuButton = document.getElementById("openMenuNav");

navMenuButton.addEventListener("click", function() {
  menuOverlay.classList.add("active");
});

const featuredMenuButton = document.getElementById("featuredMenuButton");

featuredMenuButton.addEventListener("click", function() {
  menuOverlay.classList.add("active");
});

const ctaMenuButton = document.getElementById("ctaMenuButton");

ctaMenuButton.addEventListener("click", function() {
  menuOverlay.classList.add("active");
});

const images = [
  "scp/pastries.png",
  "scp/cafe-restaurant.jpg",
  "scp/cafe-interior.png",
  "scp/cappuccino.jpg"
];

const slides = [
  document.querySelector(".image-one"),
  document.querySelector(".image-two")
];

let currentImage = 0;
let activeSlide = 0;

slides[0].style.backgroundImage = `url("${images[0]}")`;
slides[0].classList.add("active");

function changeBackground() {

  const nextImage = (currentImage + 1) % images.length;
  const nextSlide = 1 - activeSlide;

  slides[nextSlide].style.backgroundImage =
    `url("${images[nextImage]}")`;

  // Allow the new image to load before fading it in.
  const image = new Image();

  image.onload = function() {
    slides[nextSlide].classList.add("active");
    slides[activeSlide].classList.remove("active");

    currentImage = nextImage;
    activeSlide = nextSlide;
  };

  image.onerror = function() {
    console.error("Could not load image:", images[nextImage]);
  };

  image.src = images[nextImage];
}

setInterval(changeBackground, 5000);

// NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = newsletterEmail.value;

  newsletterMessage.textContent =
    "Thank you for subscribing! Stay tuned for café updates.";

  newsletterForm.reset();
});


// CUSTOMER REVIEW FORM

const reviewForm = document.getElementById("reviewForm");
const reviewMessage = document.getElementById("reviewMessage");

reviewForm.addEventListener("submit", function(event) {
  event.preventDefault();

  reviewMessage.textContent =
    "Thank you for your review! It has been submitted for approval.";

  reviewForm.reset();
});


// BACK TO TOP BUTTON




// INTERACTIVE IMAGE GALLERY

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentGalleryImage = 0;

// OPEN IMAGE

galleryImages.forEach(function(image, index) {

  image.addEventListener("click", function() {

    currentGalleryImage = index;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");

  });

});

// CLOSE LIGHTBOX

lightboxClose.addEventListener("click", function() {
  lightbox.classList.remove("active");
});

// NEXT IMAGE

lightboxNext.addEventListener("click", function() {

  currentGalleryImage =
    (currentGalleryImage + 1) % galleryImages.length;

  lightboxImage.src = galleryImages[currentGalleryImage].src;
  lightboxImage.alt = galleryImages[currentGalleryImage].alt;

});

// PREVIOUS IMAGE

lightboxPrev.addEventListener("click", function() {

  currentGalleryImage =
    (currentGalleryImage - 1 + galleryImages.length) % galleryImages.length;

  lightboxImage.src = galleryImages[currentGalleryImage].src;
  lightboxImage.alt = galleryImages[currentGalleryImage].alt;

});

// CLOSE LIGHTBOX BY CLICKING BACKGROUND

lightbox.addEventListener("click", function(event) {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

// CLOSE LIGHTBOX WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    lightbox.classList.remove("active");
  }
});



// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
  ".cafe-gallery, .reviews-section, .newsletter-section, .cafe-cta, .visit-section"
);

revealElements.forEach(function(element) {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.15
});

revealElements.forEach(function(element) {
  revealObserver.observe(element);
});



// LOADING SCREEN

window.addEventListener("load", function() {

  const loadingScreen = document.getElementById("loadingScreen");

  loadingScreen.classList.add("hide");

});