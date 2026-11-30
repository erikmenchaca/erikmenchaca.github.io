const requireElement = <T extends HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`Required page element not found: ${selector}`);
  }
  return element;
};

const menuButton = requireElement<HTMLButtonElement>("#menuButton");
const navLinks = requireElement<HTMLElement>("#navLinks");

const closeMenu = (): void => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
};

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event: MouseEvent) => {
  if (event.target instanceof Element && event.target.closest("a") !== null) {
    closeMenu();
  }
});

document.addEventListener("click", (event: MouseEvent) => {
  if (
    event.target instanceof Node &&
    !navLinks.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

requireElement<HTMLElement>("#year").textContent = String(
  new Date().getFullYear(),
);

const courseNames = [
  "Human-Centered Computing",
  "Prototyping and Usability Testing",
  "Design for Accessibility",
  "Mobile Design",
  "Cognitive Psychology",
  "Research Methods",
  "Statistics",
  "Deaf Culture",
  "American Sign Language",
] as const;

const courseList = requireElement<HTMLElement>("#courseList");
for (const name of courseNames) {
  const chip = document.createElement("span");
  chip.className = "course-chip";
  chip.textContent = name;
  courseList.append(chip);
}

const projectFilters =
  document.querySelectorAll<HTMLButtonElement>(".project-filter");
const projectCards =
  document.querySelectorAll<HTMLAnchorElement>(".project-card[data-category]");
const filterStatus = requireElement<HTMLElement>("#filterStatus");
const workGrid = requireElement<HTMLElement>(".work-grid");

for (const filter of projectFilters) {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    if (category === undefined) {
      return;
    }

    for (const button of projectFilters) {
      button.setAttribute("aria-pressed", String(button === filter));
    }

    let visibleProjects = 0;
    for (const card of projectCards) {
      const categories = card.dataset.category?.split(" ") ?? [];
      const isVisible = category === "all" || categories.includes(category);
      card.hidden = !isVisible;
      if (isVisible) {
        visibleProjects += 1;
      }
    }

    filterStatus.textContent = `Showing ${visibleProjects} ${
      visibleProjects === 1 ? "project" : "projects"
    }`;
    workGrid.dataset.visibleCount = String(visibleProjects);
  });
}

const hero = requireElement<HTMLElement>(".hero");
const rainLayer = requireElement<HTMLElement>(".rain-layer");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  const raindropPositions = [5, 12, 19, 27, 35, 43, 51, 59, 67, 75, 83, 91, 97];

  raindropPositions.forEach((position, index) => {
    const drop = document.createElement("span");
    drop.className = "rain-drop";
    drop.style.left = `${position}%`;
    drop.style.setProperty("--drop-delay", `${index * 55}ms`);
    drop.style.setProperty("--drop-duration", `${950 + (index % 4) * 120}ms`);
    drop.style.setProperty("--drop-drift", `${(index % 2 === 0 ? 1 : -1) * 14}px`);
    rainLayer.append(drop);
  });

  requestAnimationFrame(() => hero.classList.add("is-entering"));
}
