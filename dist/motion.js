if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll("[data-reveal]").forEach((section) => reveal.observe(section));
}

const skillsBar = document.querySelector(".stack");
const skillsWindow = skillsBar.querySelector(".stack-window");
const skillsTrack = skillsBar.querySelector(".stack-track");
const skillsList = skillsTrack.querySelector(".stack-list");
const skillsToggle = skillsBar.querySelector(".stack-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const skillsCopy = skillsList.cloneNode(true);
skillsCopy.classList.add("stack-copy");
skillsCopy.setAttribute("aria-hidden", "true");
skillsTrack.append(skillsCopy);

const skillCards = Array.from(skillsTrack.querySelectorAll("li"));
let measurements = [];
let highlighted = new Set();
let visible = true;
let paused = false;
let frame = 0;
const focusRadius = 145;

function highlightCenter() {
  const windowBounds = skillsWindow.getBoundingClientRect();
  const center = windowBounds.left + windowBounds.width / 2 - skillsTrack.getBoundingClientRect().left;
  const next = new Set();

  for (const { card, midpoint } of measurements) {
    const distance = Math.abs(midpoint - center);
    if (distance >= focusRadius) continue;
    const progress = 1 - distance / focusRadius;
    const emphasis = progress * progress * (3 - 2 * progress);
    card.style.setProperty("--emphasis", emphasis.toFixed(3));
    next.add(card);
  }

  for (const card of highlighted) {
    if (!next.has(card)) card.style.removeProperty("--emphasis");
  }
  highlighted = next;
}

function animateSkills() {
  highlightCenter();
  frame = requestAnimationFrame(animateSkills);
}

function updatePlayback() {
  cancelAnimationFrame(frame);
  if (reducedMotion.matches) return;
  if (visible && !paused) frame = requestAnimationFrame(animateSkills);
}

function measureSkills() {
  if (reducedMotion.matches) {
    for (const card of highlighted) card.style.removeProperty("--emphasis");
    highlighted.clear();
    return;
  }

  const pixelsPerSecond = 66;
  skillsTrack.style.setProperty("--scroll-duration", `${skillsTrack.getBoundingClientRect().width / 2 / pixelsPerSecond}s`);
  measurements = skillCards.map((card) => ({ card, midpoint: card.offsetLeft + card.offsetWidth / 2 }));
  highlightCenter();
}

skillsBar.classList.add("stack-moving");
skillsToggle.hidden = false;
measureSkills();
updatePlayback();

new ResizeObserver(measureSkills).observe(skillsWindow);
reducedMotion.addEventListener("change", () => {
  measureSkills();
  updatePlayback();
});

if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(skillsWindow);
}

skillsToggle.addEventListener("click", () => {
  paused = skillsBar.classList.toggle("stack-paused");
  skillsToggle.setAttribute("aria-label", paused ? "Resume skills scrolling" : "Pause skills scrolling");
  highlightCenter();
  updatePlayback();
});
