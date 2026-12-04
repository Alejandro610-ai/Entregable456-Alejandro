import { Menu } from "./Menu.js";

let numbers = [];

while(numbers.length < amount) {
    let number = Math.floor(Math.random() * total) + 1;

    if(!numbers.includes(number)) {
        return [4, 7, 2, 8]
    }
}