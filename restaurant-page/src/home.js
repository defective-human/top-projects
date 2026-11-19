import WanminRestaurant from "./wanmin-restaurant.jpeg";

function Home() {
  const div = document.createElement("div");
  const h1 = document.createElement("h1");
  h1.textContent = "Wanmin Restaurant";
  const img = document.createElement("img");
  img.classList.add("restaurant-img");
  img.src = WanminRestaurant;
  const description = document.createElement("p");
  description.textContent =
    "A famous restaurant located in Chihu Rock, Liyue Harbor, Sea of Clouds, Liyue. Some say that the goal of this restaurant is to keep everyone on earth well fed, while others believe that it strives to unify all the regional cuisines of the world. Either way, with its unique dishes, Wanmin Restaurant is surely a place worth visiting. If you really don't have time, why not grab some takeout?";
  div.appendChild(h1);
  div.appendChild(img);
  div.appendChild(description);
  const content = document.querySelector("#content");
  content.appendChild(div);
}

export { Home };