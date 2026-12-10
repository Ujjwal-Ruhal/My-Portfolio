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
const skillsTrack = skillsBar.querySelector(".stack-track");
const skillsList = skillsTrack.querySelector(".stack-list");
const skillsToggle = skillsBar.querySelector(".stack-toggle");
const skillsCopy = skillsList.cloneNode(true);
skillsCopy.classList.add("stack-copy");
skillsCopy.setAttribute("aria-hidden", "true");
skillsTrack.append(skillsCopy);

function setSkillsSpeed() {
  const pixelsPerSecond = 54;
  skillsTrack.style.setProperty("--scroll-duration", `${skillsList.getBoundingClientRect().width / pixelsPerSecond}s`);
}

skillsBar.classList.add("stack-moving");
skillsToggle.hidden = false;
setSkillsSpeed();
window.addEventListener("resize", setSkillsSpeed);

skillsToggle.addEventListener("click", () => {
  const paused = skillsBar.classList.toggle("stack-paused");
  skillsToggle.setAttribute("aria-label", paused ? "Resume skills scrolling" : "Pause skills scrolling");
});
