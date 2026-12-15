import { Dish } from "./Dish.js";

export class Menu {

    constructor() {

        this.dishes = {
            principal: [],
            bebida: [],
            postre: []
        };

        this.chosenDishes = {
            principal: null,
            bebida: null,
            postre: null
        };

        this.dishNames = {
    principal: {
        1: "Insalata",
        2: "Spaghetti",
        3: "Gnocchi",
        4: "Zuppa",
        5: "Riso con pollo",
        6: "Pizza",
        7: "Hamburguer",
        8: "Panino",
        9: "Gambero",
        10: "Hot dog"
    },

    bebida: {
        1: "Succo",
        2: "Acqua",
        3: "Vino",
        4: "Birra",
        5: "Mate"
    },

    postre: {
        1: "Torta",
        2: "Cioccolato",
        3: "Gelato",
        4: "Ciambelle",
        5: "Maddalena",
        6: "Gelato con palline",
        7: "Chupa-Chups",
        8: "Flan",
        9: "Lecca-lecca",
        10: "Biscotto"
    }
};


        this.categories = {
            principal: {
                total: 10,
                visible: 4,
                name: "Comida"
            },

            bebida: {
                total: 5,
                visible: 2,
                name: "Bebida"
            },

            postre: {
                total: 10,
                visible: 4,
                name: "Postre"
            }
        };
    }

    generateRandomDishes() {

        for (const category in this.categories) {
            const info = this.categories[category];
            const numbers = [];

            while (numbers.length < info.visible) {

                const random = Math.floor(

                    Math.random() * info.total

                ) + 1;

                if (!numbers.includes(random)) {

                    numbers.push(random);
                }
            }

            this.dishes[category] = numbers.map(number => {

                let prefix = "comida";

                if (category === "bebida") {
                    prefix = "bebida";
                }

                if (category === "postre") {
                    prefix = "postre";
                }

                return new Dish(
                    category,
                    number,
                    this.dishNames[category][number],
                    `img/${prefix}${number}.png`
                );
            });
        }
    }

    selectDish(dish) {
        this.chosenDishes[dish.category] = dish;
    }

    isComplete() {

        return Object.values(this.chosenDishes)
            .every(dish => dish !== null);

    }

    save() {

        if (!this.isComplete()) {
            return false;
        }

        const data = {};

        for (const category in this.chosenDishes) {

            data[category] =
                this.chosenDishes[category].toJSON();
        }

        localStorage.setItem(
            "myMenu",
            JSON.stringify(data)
        );

        return true;
    }

    load() {

        const saved = localStorage.getItem("myMenu");

        if (!saved) {
            return false;
        }

        try {

            const data = JSON.parse(saved);

            for (const category in this.chosenDishes) {

                if (
                    data[category] &&
                    this.categories[category]
                ) {

                    const dish = data[category];

                    this.chosenDishes[category] = new Dish(
                        dish.category,
                        dish.number,
                        dish.name,
                        dish.image
                    );
                }
            }

            return true;

        } catch (error) {

            localStorage.removeItem("myMenu");
            return false;
        }
    }

    clear() {

        this.chosenDishes = {
            principal: null,
            bebida: null,
            postre: null
        };

        localStorage.removeItem("myMenu");
    }
}