// Project filtering
const filters = document.querySelectorAll(".project-filters button");
const projects = document.querySelectorAll(".project");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    const category = filter.textContent.toLowerCase();

    filters.forEach(item => {item.classList.remove("active");item.setAttribute("aria-pressed","false");});
    filter.classList.add("active");
    filter.setAttribute("aria-pressed","true");

    projects.forEach(project => {
      const projectText = project.textContent.toLowerCase();

      if (
        category === "all" || (category === "creative" && projectText.includes("marketing")) ||
        projectText.includes(category)
      ) {
        project.hidden = false;
      } else {
        project.hidden = true;
      }
    });
  });
});


// Fade projects in as you scroll
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15
  }
);

document
  .querySelectorAll(".project, .about, .experience, .contact")
  .forEach(section => {
    observer.observe(section);
  });


// Change header slightly when scrolling
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
