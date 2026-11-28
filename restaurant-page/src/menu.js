import blackBackPerchStew from "./images/Black-Back_Perch_Stew.webp";
import squirrelFish from "./images/Squirrel_Fish.webp";
import comeAndGetIt from "./images/Come_and_Get_It.webp";
import tripleLayeredConsomme from "./images/Triple-Layered_Consomm%3F.webp";
import universalPeace from "./images/Universal_Peace.webp";
import mintyMeatRolls from "./images/Minty_Meat_Rolls.webp";
import dragonBeardNoodles from "./images/Dragon_Beard_Noodles.webp";
import stuffedTofuWithMincedMeat from "./images/Stuffed_Tofu_with_Minced_Meat.webp";
import jueyunChiliChicken from "./images/Jueyun_Chili_Chicken.webp";
import crystalShrimp from "./images/Crystal_Shrimp.webp";
import Mint_Salad from "./images/Mint_Salad.webp";
import Crab_Roe_Tofu from "./images/Crab_Roe_Tofu.webp";
import Grilled_Tiger_Fish from "./images/Grilled_Tiger_Fish.webp";
import Honey_Char_Siu from "./images/Honey_Char_Siu.webp";
import Rice_Buns from "./images/Rice_Buns.webp";

export default function showMenuPage() {
  const menu = [
    {
      name: "Black-Back Perch Stew",
      description: "A poached fish dish. The fresh and tasty fish fillets are tender and juicy. The secret to this recipe is adding powdered Violetgrass into the heated oil to give the dish that aromatic scent. It's spicy, but not too spicy.",
      price: 5000,
      fileName: blackBackPerchStew
    },
    {
      name: "Squirrel Fish",
      description: "A hard-to-prepare fish dish. The fish is first completely deboned before crisscross cuts are made on the skin. The fish is then coated in flour and deep-fried to a golden-brown color, then served with ketchup drizzled on top. It is tender and juicy on the inside and crispy on the outside. The dish resembles a squirrel's tail to a certain degree, hence the name.",
      price: 5000,
      fileName: squirrelFish
    },
    {
      name: "Come and Get It",
      description: `A dish made out of a luxurious variety of ingredients. There is no great refinement in the making of this food, and it appears in Liyue often during festival season. Whenever this dish is served up, the person at the head of the table will invite everyone to dig in, saying "Come on, eat, eat," hence the name.`,
      price: 5000,
      fileName: comeAndGetIt
    },
    {
      name: "Triple-Layered Consommé",
      description: `A neatly arranged dish. The ham, fowl, and bamboo shoots have been sliced into threads of equal length, and they've been laid out neatly in the soup bowl after being steamed at high heat, before being covered in consommé. The layers are distinct, and the mouthfeel is salty yet fresh.`,
      price: 5000,
      fileName: tripleLayeredConsomme
    },
    {
      name: "Universal Peace",
      description: `Colorful staple food. Maintains perfect balance between soft and fragrant rice and all kinds of carefully selected sweet ingredients. This dish is mainly known for its meaning as a symbol of prosperity and peace, and less so for its taste. However, with such noble ideals behind it, its flavor should not disappoint.`,
      price: 5000,
      fileName: universalPeace
    },
    {
      name: "Minty Meat Rolls",
      description: `A sour-and-spicy dish. The marinated meat has been thinly sliced and rolled into the mint leaves, before being brushed with a sauce blend containing Jueyun Chilis. The unique mint flavor adds the finishing touch to this dish, turning it into an excellent addition to any cold platter.`,
      price: 5000,
      fileName: mintyMeatRolls
    },
    {
      name: "Dragon Beard Noodles",
      description: `Noodles that are as slender as the hairs on a dragon's beard. The green onion is fried in a wok before the soup and condiments are added. Last in are the noodles, after which the lot is ladled out and plated up. The noodles must be skillfully hand-pulled multiple times before they become extremely thin — a technique that makes this dish the most challenging noodle recipe in Liyue.`,
      price: 5000,
      fileName: dragonBeardNoodles
    },
    {
      name: "Stuffed Tofu with Minced Meat",
      description: `A savory tofu dish stuffed with a succulent meat filling. Each block of tofu is hollowed out and packed with a perfectly seasoned minced meat, then seared until golden-brown before being braised in a rich, flavorful sauce. From humble, everyday ingredients emerges a taste of home, the most beloved and familiar comfort food found in every street and alleyway.`,
      price: 5000,
      fileName: stuffedTofuWithMincedMeat
    },
    {
      name: "Jueyun Chili Chicken",
      description: `Chicken in a dressing, served cold. The way this dish has been prepared captures the succulence of the chicken perfectly. Beneath the glowing gold skin, the meat has a mildly hot flavor.`,
      price: 2500,
      fileName: jueyunChiliChicken
    },
    {
      name: "Crystal Shrimp",
      description: `One of Liyue's traditional snacks. The stuffing is taken from whole fresh shrimp, and the glistening quality of the flour can be guessed at from the translucence of the outer skin. Has a springy, tasty chew.`,
      price: 2500,
      fileName: crystalShrimp
    },
    {
      name: "Mint Salad",
      description: `A fragrant salad dish. Finely chopped Jueyun Chilis blended with a sauce and mixed with Mint leaves. It looks like nothing special, but it has surprisingly potent powers of refreshment and reinvigoration. It is also the perfect palate-cleanser after a greasy, indulgent meal.`,
      price: 2500,
      fileName: Mint_Salad
    },
    {
      name: "Crab Roe Tofu",
      description: `A dish with a tender mouthfeel. Crab roe is stir-fried till the oil within oozes out before being added to boiled tofu and accented with broth. Simple, yes, but gloriously fresh.`,
      price: 2500,
      fileName: Crab_Roe_Tofu
    }, 
    {
      name: "Grilled Tiger Fish",
      description: "A fish kebab grilled over an open flame. The fish is a fresh catch straight from the harbor, lightly seasoned and swiftly grilled. Its aroma attracts the street cats. Indeed, freshness is the secret of flavor.",
      price: 1250,
      fileName: Grilled_Tiger_Fish
    },
    {
      name: "Honey Char Siu",
      description: `A type of roasted meat from Liyue. As the name implies, the marinated meat skewered with a special metal fork is hung above the stove and roasted. The taste of freshly roasted Char Siu is a favorite of many gourmand.`,
      price: 1250,
      fileName: Honey_Char_Siu
    },
    {
      name: "Rice Buns",
      description: `Soft and fluffy buns. The rice and horsetail have been ground into flour and kneaded into dough before being placed into a steaming basket. They can be eaten as-is or with a vegetable filling. Portable and satiating, it is a very popular dish in the Liyue region.`,
      price: 1250,
      fileName: Rice_Buns
    },
  ];
  menu.sort((a, b) => a.name.localeCompare(b.name));
  document.querySelector("#content").innerHTML = `
    <h1>Menu</h1>
    <div class="menu"></div>
  `;
  menu.forEach((dish) => {
    document.querySelector(".menu").insertAdjacentHTML("beforeend", `    
      <div class="dish">
        <h2 class="dish__name">${dish.name}</h2>
        <img class="dish__img" src="${dish.fileName}">
        <p class="dish__description">${dish.description}</p>
        <p class="dish__price">$${Math.round((dish.price / 10) / 55)}</p>
      </div>
    `)
  })
}