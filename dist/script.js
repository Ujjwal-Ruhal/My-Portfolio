// Store the visitor's theme locally. The page defaults to dark on a first visit.
const toggle = document.querySelector("#theme");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  toggle.setAttribute("aria-pressed", String(theme === "light"));
}
try {
  applyTheme(localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark");
} catch { applyTheme("dark"); }
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try { localStorage.setItem("portfolio-theme", theme); } catch { /* Private browsing can disable storage. */ }
});
