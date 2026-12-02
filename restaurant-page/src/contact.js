import xiangling from "./images/Xiangling · Outfit splash art.png"

export default function showContactPage() {
  document.querySelector("#content").innerHTML = `
  <div class="contact">
    <h1>Contact Us</h1>
    <div class="contact__flex">
      <form class="contact__form">
        <input type="text" placeholder="Name" class="contact__name">
        <input type="email" placeholder="Email" class="contact__email" required>
        <textarea class="contact__message" placeholder="Message" rows="4" required></textarea>
        <button type="submit" class="contact__button">Send</button>
      </form>
      <img src="${xiangling}" class="contact__img">
    </div>
  </div> 
  `;

  const contactForm = document.querySelector(".contact__form");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Email sent.")
    contactForm.reset();
  });
}