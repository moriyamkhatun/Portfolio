// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  themeToggleBtn.setAttribute("aria-pressed", String(isLight));
  themeToggleBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "light");

themeToggleBtn.addEventListener("click", function () {
  const isCurrentlyLight = document.body.classList.contains("light-mode");
  const nextIsLight = !isCurrentlyLight;
  applyTheme(nextIsLight);
  localStorage.setItem("portfolio-theme", nextIsLight ? "light" : "dark");
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormStatus(message, isError) {
  formStatus.textContent = message;
  formStatus.classList.toggle("is-error", isError);
  formStatus.classList.toggle("is-success", !isError);
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const senderName = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  emailInput.classList.remove("is-invalid");
  emailInput.removeAttribute("aria-invalid");

  if (!emailValue) {
    emailInput.classList.add("is-invalid");
    emailInput.setAttribute("aria-invalid", "true");
    showFormStatus("Error: Please enter your email address.", true);
    emailInput.focus();
    return;
  }

  if (!isValidEmail(emailValue)) {
    emailInput.classList.add("is-invalid");
    emailInput.setAttribute("aria-invalid", "true");
    showFormStatus("Error: Please enter a valid email address (e.g. name@example.com).", true);
    emailInput.focus();
    return;
  }

  if (!senderName) {
    showFormStatus("Error: Please enter your name.", true);
    nameInput.focus();
    return;
  }

  if (!messageValue) {
    showFormStatus("Error: Please enter a message before sending.", true);
    messageInput.focus();
    return;
  }

  showFormStatus("Thanks, " + senderName + "! Your message has been recorded.", false);
  contactForm.reset();
});

// 3. Scroll-Triggered "Back to Top" Button
const backToTopBtn = document.getElementById("back-to-top");

function toggleBackToTop() {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("is-visible");
  } else {
    backToTopBtn.classList.remove("is-visible");
  }
}

window.addEventListener("scroll", toggleBackToTop, { passive: true });
toggleBackToTop();

backToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
