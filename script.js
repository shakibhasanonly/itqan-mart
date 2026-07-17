// ===============================
// Sticky Header
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "#000";
    header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";
  } else {
    header.style.background = "rgba(0,0,0,.85)";
    header.style.boxShadow = "none";
  }
});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// ===============================
// Scroll Reveal Animation
// ===============================

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll(".card,.product-card,.why-grid div,.about,.contact")
.forEach(el => {

  el.style.opacity = "0";
  el.style.transform = "translateY(50px)";
  el.style.transition = ".7s";

  observer.observe(el);

});

// ===============================
// Product Card Hover Effect
// ===============================

document.querySelectorAll(".product-card").forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.transform = "translateY(-12px) scale(1.03)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "translateY(0) scale(1)";

  });

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("div");

topBtn.className = "top-btn";

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

// ===============================
// WhatsApp Floating Button
// ===============================

const whatsapp = document.createElement("a");

whatsapp.href = "https://api.whatsapp.com/qr/QZ47V7BC6MXQK1?autoload=1&app_absent=0";

whatsapp.target = "_blank";

whatsapp.className = "whatsapp";

whatsapp.innerHTML = '<i class="fab fa-whatsapp"></i>';

document.body.appendChild(whatsapp);

// ===============================
// Loading Animation
// ===============================

window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});

document.body.style.opacity = "0";

document.body.style.transition = "opacity .8s";

// ===============================
// Active Navbar Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 120;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }

  });

});
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});