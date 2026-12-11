// Store the visitor's theme locally. The page defaults to dark on a first visit.
const toggle = document.querySelector("#theme");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  toggle.setAttribute("aria-pressed", String(theme === "light"));
}
try {
  applyTheme(
    localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark",
  );
} catch {
  applyTheme("dark");
}
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    /* Private browsing can disable storage. */
  }
});

// Cycle through resume-backed roles beside the portrait.
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const roleLabel = document.querySelector("#portrait-role");
const roles = ["Python Developer", "Backend Developer", "Django Developer"];
let roleIndex = 0;
let roleTimer;
function scheduleRoles() {
  clearInterval(roleTimer);
  if (motionPreference.matches || document.hidden) return;
  roleTimer = setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleLabel.textContent = roles[roleIndex];
    roleLabel.animate(
      [
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 300 },
    );
  }, 2800);
}
scheduleRoles();
motionPreference.addEventListener("change", scheduleRoles);
document.addEventListener("visibilitychange", scheduleRoles);

// Reveal each project on its first entry. Content remains readable without JS.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      entering.forEach((entry, index) => {
        if (!motionPreference.matches) {
          entry.target.style.animationDelay = index * 140 + "ms";
          entry.target.classList.add("project-enter");
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(".projects article")
    .forEach((card) => observer.observe(card));
}

// The site is static. Compose a draft locally and let the visitor send it.
document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const name = fields.get("name").trim();
  const subject = encodeURIComponent("Portfolio enquiry from " + name);
  const body = encodeURIComponent(
    fields.get("message").trim() + "\n\n" + name + "\n" + fields.get("email"),
  );
  location.href =
    "mailto:ujjwalruhal08@gmail.com?subject=" + subject + "&body=" + body;
});
