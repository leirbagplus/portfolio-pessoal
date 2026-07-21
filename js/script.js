const menu = document.querySelector(".nav-menu");
const btn = document.querySelector("#menu-btn");

btn.addEventListener("click", () => {
  menu.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
  });
});
