// 🌿 Fade-in on load
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// 🌿 Smooth fade-out transition between pages
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("https://wa.me")) return;
  e.preventDefault();
  document.body.classList.remove("loaded");
  setTimeout(() => (window.location = href), 300);
});

// 🌿 Scroll progress bar
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.id = "scrollProgress";
  bar.style.position = "fixed";
  bar.style.top = "0";
  bar.style.left = "0";
  bar.style.height = "4px";
  bar.style.width = "0%";
  bar.style.background = "#C6862E";
  bar.style.zIndex = "9999";
  document.body.appendChild(bar);
});
window.addEventListener("scroll", () => {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const scroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  bar.style.width = (scroll / height) * 100 + "%";
});

// 🌿 Mobile menu toggle
function toggleMenu() {
  const nav = document.querySelector(".site-nav");
  const btn = document.querySelector(".nav-toggle");
  const text = btn.querySelector(".menu-text");
  const icon = btn.querySelector(".menu-icon");

  const open = nav.classList.toggle("show");
  text.textContent = open ? "Close" : "Menu";
  icon.textContent = open ? "✖" : "☰";

  // Auto-close when clicking a link
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");
      text.textContent = "Menu";
      icon.textContent = "☰";
    });
  });
}
window.toggleMenu = toggleMenu;

// 🌿 Theme toggle (light/dark)
function toggleTheme() {
  const root = document.documentElement;
  if (root.dataset.theme === "dark") {
    root.removeAttribute("data-theme");
    localStorage.removeItem("theme");
  } else {
    root.dataset.theme = "dark";
    localStorage.setItem("theme", "dark");
  }
}
window.toggleTheme = toggleTheme;

// Remember user theme
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.dataset.theme = "dark";
}

// 🌿 WhatsApp Chat Button
function openWhatsApp() {
  const phone = "+919876543210"; // Replace with your real number
  const msg = encodeURIComponent("Hi — I found you via your website and would love to know more about your coaching programs.");
  window.open(`https://wa.me/${phone.replace(/\D/g, "")}?text=${msg}`, "_blank");
}
window.openWhatsApp = openWhatsApp;

// 🌿 Contact Form Submit Handler (demo)
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    return alert("Please fill out all fields before sending.");
  }
  alert(`Thank you, ${name.value.trim()} — your message has been received (demo only).`);
  e.target.reset();
}
window.handleSubmit = handleSubmit;

// 🌿 Newsletter Signup
function subscribe(e) {
  e.preventDefault();
  const input = document.getElementById("newsletterEmail");
  if (!input.value.trim()) return alert("Please enter your email address.");
  alert("Thank you — you've joined the Growth Circle! (demo only)");
  input.value = "";
}
window.subscribe = subscribe;

// 🌿 Reveal animations on scroll
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

// 🌿 Auto-update footer year
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
