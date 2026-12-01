import "./styles.css";
import showHomePage from "./home.js";
import showMenuPage from "./menu.js";
import showContactPage from "./contact.js";

const pages = {
  home: showHomePage,
  menu: showMenuPage,
  contact: showContactPage
};
const navButtons = document.querySelectorAll(".nav-button");
const homeButton = document.querySelector(".nav-button[data-page='home']");
let lastActiveNavButton;

// Show home page at the start
homeButton.classList.add("nav-button--active");
lastActiveNavButton = homeButton;
showHomePage();

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    lastActiveNavButton.classList.remove("nav-button--active");
    button.classList.add("nav-button--active");
    lastActiveNavButton = button;
    pages[button.dataset.page]();
  });
});
