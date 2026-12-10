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
const skillsToggle = skillsBar.querySelector(".stack-toggle");
const skillsTracks = skillsBar.querySelectorAll(".stack-track");

for (const track of skillsTracks) {
  const copy = track.firstElementChild.cloneNode(true);
  copy.classList.add("stack-copy");
  copy.setAttribute("aria-hidden", "true");
  track.append(copy);
}

function setSkillsSpeed() {
  const pixelsPerSecond = 52;
  for (const track of skillsTracks) {
    const width = track.firstElementChild.offsetWidth;
    track.style.setProperty("--scroll-duration", `${width / pixelsPerSecond}s`);
  }
}

skillsBar.classList.add("stack-moving");
skillsToggle.hidden = false;
setSkillsSpeed();
window.addEventListener("resize", setSkillsSpeed);

skillsToggle.addEventListener("click", () => {
  const paused = skillsBar.classList.toggle("stack-paused");
  skillsToggle.setAttribute("aria-label", paused ? "Resume skills scrolling" : "Pause skills scrolling");
});
