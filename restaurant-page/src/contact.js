import xiangling from "./images/Xiangling.webp"

export default function showContactPage() {
  document.querySelector("#content").innerHTML = `
  <div class="contact">
    <h1>Contact Us</h1>
    <form class="contact__form">
      <input type="text" placeholder="Name" class="contact__name">
      <input type="email" placeholder="Email" class="contact__email" required>
      <textarea class="contact__message" placeholder="Message" required></textarea>
      <button type="submit" class="contact__button">Send</button>
    </form>
  </div> 
  `;
}