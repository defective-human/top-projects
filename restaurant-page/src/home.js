import restaurantImg from "./images/wanmin-restaurant.jpeg";

export default function showHomePage() {
  document.querySelector("#content").innerHTML = `
    <div class="restaurant">
      <h1 class="restaurant__name">Wanmin Restaurant</h1>
      <img src="${restaurantImg}" class="restaurant__img">
      <p class="restaurant__description">
        A famous restaurant located in Chihu Rock, Liyue Harbor, Sea of Clouds, Liyue. Some say that the goal of this restaurant is to keep everyone on earth well fed, while others believe that it strives to unify all the regional cuisines of the world. Either way, with its unique dishes, Wanmin Restaurant is surely a place worth visiting. If you really don't have time, why not grab some takeout?
      </p>
    </div>
  `;
}