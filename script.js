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
