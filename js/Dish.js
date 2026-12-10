


export class Dish {

  constructor(category, number, name, image) {
    this.category = category;
    this.number = number;
    this.name = name;
    this.image = image;

    this.selected = false;
    this.element = null;
  }

  createElement(onSelect) {
    const button = document.createElement("button");

    button.type = "button";
    button.classList.add("option");

    if (this.category === "principal") {
      button.classList.add(
        ["first", "second", "third", "fourth"][this.number - 1]
      );
    }

    if (this.category === "bebida") {
      button.classList.add("b" + this.number);
    }

    if (this.category === "postre") {
      button.classList.add("p" + this.number);
    }

    const image = document.createElement("img");
    image.src = this.image;
    image.alt = this.name;

    const span = document.createElement("span");
    span.textContent = this.name;

    button.append(image, span);

    this.element = button;

    button.addEventListener("click", () => {
      onSelect(this);
    });

    return button;
  }

  setSelected(selected) {
    this.selected = selected;

    if (this.element) {
      this.element.classList.add(
        "selected",
        selected
      );
    }
  }

  toJSON() {
    return {
      category: this.category,
      number: this.number,
      name: this.name,
      image: this.image
    };
  }
}
