// script.js

// AOS
AOS.init({ duration: 900, once: true, offset: 60 });

// SWIPER — Projects
new Swiper(".projectSwiper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 28,
  autoplay: { delay: 3500, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  breakpoints: {
    0:    { slidesPerView: 1 },
    640:  { slidesPerView: 2 },
    1100: { slidesPerView: 3 }
  }
});

// NAVBAR scroll shadow
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});
if (window.scrollY > 50) navbar.classList.add("scrolled");

// ACTIVE NAV LINK on scroll
const sections   = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle("active",
          a.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(s => sectionObs.observe(s));

// SKILL BAR ANIMATION
const skillFills = document.querySelectorAll(".skill-fill");

const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("animated");
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(f => barObs.observe(f));

// DARK MODE — CSS handles icon swap via #iconSun / #iconMoon
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// PROJECT MODAL
const projectCards     = document.querySelectorAll(".project-card-link");
const projectModal     = document.getElementById("projectModal");
const modalClose       = document.getElementById("modalClose");
const modalImage       = document.getElementById("modalImage");
const modalTitle       = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech        = document.getElementById("modalTech");
const modalLink        = document.getElementById("modalLink");

projectCards.forEach(card => {
  card.addEventListener("click", () => {
    modalTitle.textContent       = card.dataset.title;
    modalImage.src               = card.dataset.image;
    modalImage.alt               = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
    modalTech.textContent        = "Technologies: " + card.dataset.tech;
    modalLink.href               = card.dataset.link || "#contact";
    projectModal.hidden          = false;
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  projectModal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
projectModal.addEventListener("click", e => { if (e.target === projectModal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !projectModal.hidden) closeModal(); });

// SWIPER — Blog
new Swiper(".blogSwiper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 28,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: ".blogSwiper .swiper-pagination", clickable: true },
  breakpoints: {
    0:    { slidesPerView: 1 },
    640:  { slidesPerView: 2 },
    1100: { slidesPerView: 3 }
  }
});

// BLOG MODAL
const blogModal      = document.getElementById("blogModal");
const blogModalClose = document.getElementById("blogModalClose");
const blogModalTitle = document.getElementById("blogModalTitle");
const blogModalImage = document.getElementById("blogModalImage");
const blogModalBody  = document.getElementById("blogModalBody");

document.querySelectorAll(".blog-read-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".blog-card");
    blogModalTitle.textContent    = card.dataset.title;
    blogModalImage.src            = card.dataset.image;
    blogModalImage.alt            = card.dataset.title;
    blogModalBody.textContent     = card.dataset.body;
    blogModal.hidden              = false;
    document.body.style.overflow  = "hidden";
  });
});

function closeBlogModal() {
  blogModal.hidden = true;
  document.body.style.overflow = "";
}

blogModalClose.addEventListener("click", closeBlogModal);
document.getElementById("blogModalCloseBtn").addEventListener("click", closeBlogModal);
blogModal.addEventListener("click", e => { if (e.target === blogModal) closeBlogModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !blogModal.hidden) closeBlogModal(); });

// MOBILE MENU — CSS handles bars/X swap via .menu-open class
const menuToggle = document.getElementById("menuToggle");
const navLinks   = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("menu-open");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});
