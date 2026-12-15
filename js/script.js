import { Menu } from "./Menu.js";

const menu = new Menu();

const containers = {
    principal: document.getElementById("principal"),
    bebida: document.getElementById("bebida"),
    postre: document.getElementById("postre")
};

const selectedElements = {
    principal: document.getElementById("result-menu"),
    bebida: document.getElementById("result-drink"),
    postre: document.getElementById("result-dessert")
};
const selectedImages = {};

for (const category in selectedElements) {
    const img = document.createElement("img");

    img.hidden = true;
    img.classList.add("selected-image");

    selectedElements[category].before(img);

    selectedImages[category] = img;
}
const counter = document.getElementById("item-count");

const message = document.getElementById("message");

function renderMenu() {
    menu.generateRandomDishes();

    for (const category in containers) {
        containers[category].replaceChildren();
        menu.dishes[category].forEach(dish => {
            const card = dish.createElement(selectDish);

            const chosen = menu.chosenDishes[category];

            if (chosen && chosen.number === dish.number) {
                dish.setSelected(true);
            }
            containers[category].appendChild(card);
        });
    }
}

function selectDish(dish) {
    menu.selectDish(dish);
    for(const category in menu.dishes){
        menu.dishes[category].forEach(item => {
            const chosen = menu.chosenDishes[category];

            item.setSelected(
                chosen !== null && chosen.number === item.number
            );
        });
    };
    updatePanel();
    message.textContent = "";
}

function updatePanel() {

    for (const category in menu.chosenDishes) {

        const dish = menu.chosenDishes[category];

        if (dish) {

            selectedElements[category].textContent = dish.name;

            selectedImages[category].src = dish.image;
            selectedImages[category].alt = dish.name;
            selectedImages[category].hidden = false;

        } else {

            selectedElements[category].textContent = "Non completato";

            selectedImages[category].hidden = true;
            selectedImages[category].removeAttribute("src");
        }
    }

    let total = 0;

    for(const category in menu.chosenDishes) {
        if ( menu.chosenDishes[category] !== null) {
            total++;
        }
    }
    counter.innerHTML = total + "/ 3";
}

document.getElementById("other-options")
    .addEventListener("click", () => {
        message.textContent = "";
    });

document.getElementById("save-menu")
    .addEventListener("click", () => {
        if(menu.save()) {
            message.textContent = "Il tuo menu è stato salvato correttamente";
        } else {
            message.textContent = "Devi scegliere un piatto di ogni categoria";
        }
    });

menu.load();

renderMenu();
updatePanel();




