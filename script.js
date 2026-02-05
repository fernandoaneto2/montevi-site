document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add scroll effect to navigation
window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  } else {
    nav.style.boxShadow = "none";
  }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current * 10) / 10;
    }
  }, 16);
}

// Trigger counter animation when stats section is visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll(".stat-number");
      statNumbers.forEach((el) => {
        const value = parseFloat(el.textContent);
        animateCounter(el, value);
      });
      observer.unobserve(entry.target);
    }
  });
});

const statsSection = document.querySelector(".hero-stats");
if (statsSection) {
  observer.observe(statsSection);
}

// Button click handlers
document.querySelectorAll(".btn-primary, .btn-cta-primary").forEach((btn) => {
  btn.addEventListener("click", function () {
    alert("Redirecionando para WhatsApp ou formulário de contato...");
  });
});

document
  .querySelectorAll(".btn-secondary, .btn-cta-secondary")
  .forEach((btn) => {
    btn.addEventListener("click", function () {
      alert("Abrindo formulário de contato...");
    });
  });
