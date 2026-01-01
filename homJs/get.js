let Card = document.querySelector(".Card");

export function render(data) {
  Card.innerHTML = "";
  data.forEach((element) => {
    let card = document.createElement("div");
    card.classList.add("card");

    let image = document.createElement("img");
    image.classList.add("image");
    image.src = element.image;

    let name = document.createElement("h3");
    name.classList.add("name");
    name.innerHTML = element.name;

    let price = document.createElement("p");
    price.classList.add("price");
    price.innerHTML = `$` + element.price;

    let box = document.createElement("div");
    box.classList.add("box");

    card.append(image, name, price, box);
    Card.append(card);
  });
}
