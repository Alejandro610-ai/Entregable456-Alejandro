

export class Dish {

  constructor(category, number, name, image) {
    this.category = category;
    this.number = number;
    this.name = name;
    this.image = image;
    
  }

  createElement(button) {
    const button = document.createElement("button");

    button.type = "button";
    button.classList.add = ("option");

    if(this.category === "principal") {
      button.classList.add(
        ["first", "second", "third", "fourth"][this.number -1]
      );
    }
    if(this.category === "bebida") {
      button.classList.add("b" + this.number);
    }
    if(this.category === "postre") {
      button.classList.add("p" + this.number);
    }

    const image = document.createElement("img");
    image.src = this.image;
    image.alt = this.name;

    const span = document.createElement("span");
    span.textContent = this.name;

  }
}
  












/*<button type="button" class="option first" id="first">
            <span>Comida - 1</span>
          </button>

          <button type="button" class="option second" id="second">
            <span>Comida - 2</span>
          </button>

          <button type="button" class="option third" id="third">
            <span>Comida - 3</span>
          </button>

          <button type="button" class="option fourth" id="fourth">
            <span>Comida - 4</span>
          </button>

<button type="button" class="option b1" id="b1">
            <span>Bebida - 1</span>
          </button>

          <button type="button" class="option b2" id="b2">
            <span>Bebida - 2</span>
          </button>

          setSelected(selected){
    this.selected = selected;

    if(this.element){
      this.element.classList.toggle(
        "selected",
        selected
      );
    }
  }

  toJSON(){
    return {
      category: this.category,
      number: this.number,
      name: this.name,
      image: this.image
    };
  }
}


<button type="button" class="option p1" id="p1">
            <span>Postre - 1</span>
          </button>

          <button type="button" class="option p2" id="p2">
            <span>Postre - 2</span>
          </button>

          <button type="button" class="option p3" id="p3">
            <span>Postre - 3</span>
          </button>

          this.selected = false;
    this.element = null;


        button.addEventListener("click", () => {
      onSelect(this);
    });
          <button type="button" class="option p4" id="p4">
            <span>Postre - 4</span>
          </button>


*/
        