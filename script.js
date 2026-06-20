const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const revealItems = document.querySelectorAll(".reveal");
const faqItems = document.querySelectorAll(".faq-item");
const plannerForm = document.querySelector("#plannerForm");
const planOutput = document.querySelector("#planOutput");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navMenu.classList.toggle("active");
  document.body.classList.toggle("menu-open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    faqItems.forEach((faq) => faq.classList.remove("active"));
    if (!isActive) {
      item.classList.add("active");
    }
  });
});

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const subject = document.querySelector("#subject").value.trim();
  const hours = Number(document.querySelector("#hours").value);
  const goal = document.querySelector("#goal").value;
  const sessionCount = Math.max(3, Math.min(6, Math.round(hours / 2)));
  const sessionLength = Math.max(35, Math.round((hours * 60) / sessionCount));

  planOutput.innerHTML = `
    <strong>${subject} ${goal} plan</strong>
    <p>${sessionCount} focused sessions this week, about ${sessionLength} minutes each. Start with weak-topic review, practice retrieval, then finish with a short quiz and reflection.</p>
  `;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks. Your message is ready for the LearnSphere AI team.";
  contactForm.reset();
});
