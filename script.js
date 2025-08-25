// Tab-like section switching
const navLinks = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll(".content-section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    // Remove active states
    navLinks.forEach(l => l.classList.remove("active"));
    sections.forEach(s => s.classList.remove("active"));

    // Activate clicked link and target section
    link.classList.add("active");
    const targetId = link.getAttribute("data-target");
    document.getElementById(targetId).classList.add("active");
  });
});

// Mobile menu toggle
const toggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");
toggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});


// Carousel with dots (fixed version)
document.querySelectorAll(".carousel").forEach(carousel => {
  const track = carousel.querySelector(".carousel-track");
  const slides = track.children.length;
  let index = 0;

  // Create dots
  const dotsContainer = document.createElement("div");
  dotsContainer.classList.add("carousel-dots");
  for (let i = 0; i < slides; i++) {
    const dot = document.createElement("div");
    if (i === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);
    dot.addEventListener("click", () => {
      index = i;
      updateCarousel();
    });
  }
  carousel.appendChild(dotsContainer);

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsContainer.querySelectorAll("div").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  // Auto slide
  setInterval(() => {
    index = (index + 1) % slides;
    updateCarousel();
  }, 5000);
});
