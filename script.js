// Smooth scrolling for navigation links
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

// Add scroll effect to navbar
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (navbar) {
    navbar.classList.toggle("scrolled", currentScroll > 4);
  }
});

// Intersection Observer for animations
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const revealTargets = document.querySelectorAll(
  ".project-card, .section-title, .contact-text, .contact-btn",
);

if (revealTargets.length > 0) {
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if (prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observerOptions = {
      threshold: 0.12,
      rootMargin: "0px 0px -60px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealTargets.forEach((el) => observer.observe(el));
  }
}

// Console welcome message
console.log(
  "%c Welcome to My Portfolio! ",
  "background: #14b8a6; color: white; font-size: 20px; padding: 10px;",
);
console.log("%c Thanks for visiting! ", "color: #14b8a6; font-size: 16px;");
