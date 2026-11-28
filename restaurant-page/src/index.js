import "./styles.css";
import showHomePage from "./home.js";
import showMenuPage from "./menu.js"

const pages = {
  home: showHomePage,
  menu: showMenuPage,
};

document.querySelectorAll("button[data-page]").forEach((button) => {
  button.addEventListener("click", pages[button.dataset.page]);
});