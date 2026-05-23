const noodleFoods = [
    { name: "Mohinga", img: "images/m3.png", desc: "fish soup with rice noodles" },
    { name: "Mee Shay", img: "images/mee2.png", desc: "rice noodles with thick sauce" },
    { name: "Nan Gyi Thoke", img: "images/n4.png", desc: "thick noodle salad" },
    { name: "Shan Noodle", img: "images/s3.png", desc: "light noodles with meat" }
];

const mainDishes = [
    { name: "Danbauk (Burmese Biryani)", img: "images/birayni.png", desc: "Fragrant rice with chicken and spices" },
    { name: "Kyat Si Htamin", img: "images/riceOil1.png", desc: "Chicken oil rice with chicken" },
    { name: "Traditional Rice Meal", img: "images/ngapi1.png", desc: "Rice with curry, nga pi, and sides" },
    { name: "Nga Htamin", img: "images/ngahtmin.png", desc: "rice served with fish (fried or curry)" }
];

const desserts = [
    { name: "Shwe Yin Aye", img: "images/shweyinaye.png", desc: "coconut milk dessert with jelly and bread" },
    { name: "Mont Lin Ma Yar", img: "images/montlinbayar1.png", desc: "Crispy rice snack with soft filling" },
    { name: "Htoe Mont", img: "images/htoemont.png", desc: "sticky rice cake with coconut and nuts" },
    { name: "Mont Lone Yay Paw", img: "images/yaybaw.png", desc: "rice balls with palm sugar filling" }
];

const items = document.querySelectorAll("li");

items.forEach(li => {
  li.addEventListener("click", () => {
    li.classList.toggle("active");
  });
});

function displayFoods(foodList, containerId) {
    const container = document.getElementById(containerId);

    foodList.forEach(food => {
        container.innerHTML += `
            <div class="card">
                <img src="${food.img}" alt="${food.name}">
                <h4>${food.name}</h4>
                <p class="ingredient">${food.desc}</p>
            </div>
        `;
    });
}

displayFoods(noodleFoods, "noodleContainer");//if string , we need " "
displayFoods(mainDishes, "mainDishContainer");
displayFoods(desserts, "dessertContainer");


const exploreBtn = document.getElementById("explore");

// exploreBtn.addEventListener("click", () => {
//     const section = document.getElementById("noodles");
//     section.scrollIntoView({ behavior: "smooth" });
// });

