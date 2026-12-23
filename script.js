document.documentElement.classList.add("js");

// Mobile navigation menu
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Experience filter toggle
const filterButtons = document.querySelectorAll(".filter-btn");
const roleCards = document.querySelectorAll(".role-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    roleCards.forEach((card) => {
      const show = filter === "all" || card.dataset.era === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("is-visible");
      }
    });
  });
});

// Copy email helper
const copyEmailBtn = document.getElementById("copy-email-btn");
const emailValue = document.getElementById("email-value");

if (copyEmailBtn && emailValue) {
  copyEmailBtn.addEventListener("click", async () => {
    const text = emailValue.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      copyEmailBtn.textContent = "Copied!";
    } catch {
      copyEmailBtn.textContent = text;
    }
    window.setTimeout(() => {
      copyEmailBtn.textContent = "Copy email";
    }, 2200);
  });
}

// Subtle fade-in as sections enter view
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// Current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Automatically show portrait once photo.jpg is saved in Portfolio-folder
const avatarImg = document.getElementById("avatar-img");
const avatarInitials = document.getElementById("avatar-initials");

if (avatarImg && avatarInitials) {
  avatarImg.addEventListener("load", () => {
    avatarImg.hidden = false;
    avatarInitials.hidden = true;
  });
  avatarImg.addEventListener("error", () => {
    avatarImg.hidden = true;
    avatarInitials.hidden = false;
  });
  avatarImg.src = "photo.jpg";
}
