const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Close the menu after choosing a link (mobile)
  for (const link of nav.querySelectorAll("a")) {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
