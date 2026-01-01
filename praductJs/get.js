import { deleteData } from "./api.js";
import { Addproduct } from "./api.js";
import { editproduct } from "./api.js";
import { searchProduct } from "./api.js";
import { filterByCompany } from "./api.js";
import { filterByPrice } from "./api.js";

let add = document.querySelector(".add");
let addModal = document.querySelector(".addModal");
let addForm = document.querySelector(".addForm");
let addClose = document.querySelector(".addClose");

let editModal = document.querySelector(".editModal");
let editForm = document.querySelector(".editForm");
let editClose = document.querySelector(".editClose");

let filtercompany = document.querySelector('.filtercompany')
let filterprice = document.querySelector('.price-range')
let valuerange = document.querySelector('.value-range')
let topspan = document.querySelector('.topspan');
let search = document.querySelector(".search");

let Kart = document.querySelector(".Kart");

export function rand(data) {
  Kart.innerHTML = "";
  data.forEach((element) => {
    let card = document.createElement("div");
    card.classList.add("Card");

    let image = document.createElement("img");
    image.classList.add("image");
    image.src = element.image;

    let name = document.createElement("h3");
    name.classList.add("name");
    name.innerHTML = element.name;

    let price = document.createElement("p");
    price.classList.add("price");
    price.innerHTML = element.price + "$";

    let description = document.createElement("p");
    description.classList.add("description");
    description.innerHTML = element.description;

    let box = document.createElement("div");
    box.classList.add("box");
    box.style.display = "flex";
    box.style.justifyContent = "center";
    box.style.marginTop = "10px";
    box.style.gap = "20px";

    let delet = document.createElement("button");
    delet.innerHTML = "Delete";
    delet.style.background = "red";
    delet.style.color = "white";
    delet.style.border = "none";
    delet.style.padding = "5px 10px";
    delet.style.borderRadius = "5px";
    delet.onclick = () => {
      deleteData(element.id);
    };

    let edit = document.createElement("button");
    edit.innerHTML = "Edit";
    edit.style.background = "green";
    edit.style.color = "white";
    edit.style.border = "none";
    edit.style.padding = "5px 10px";
    edit.style.borderRadius = "5px";
    edit.onclick = () => {
      editModal.showModal();
      editForm.productId.value = element.id;
      editForm.productImage.value = element.image;
      editForm.productName.value = element.name;
      editForm.productPrice.value = element.price;
      editForm.description.value = element.description; 
    };

    box.append(delet, edit);
    card.append(image, name, price, description, box);
    Kart.append(card);
  });
}

editForm.onsubmit = (e) => {
  e.preventDefault();
  let data = {
    id: editForm.productId.value,
    name: editForm.productName.value,
    price: editForm.productPrice.value,
    description: editForm.description.value, 
    image: editForm.productImage.value,
  };
  editproduct(data.id, data);
  editModal.close();
  editForm.reset();
};

editClose.onclick = () => {
  editModal.close();
  editForm.reset();
};

add.onclick = () => {
  addModal.showModal();
  addForm.reset();
};

addForm.onsubmit = (e) => {
  e.preventDefault();
  let data = {
    name: addForm.productName.value,
    price: addForm.productPrice.value,
    image: addForm.productImage.value,
    description: addForm.description.value 
  };
  Addproduct(data);
  addModal.close();
  addForm.reset();
};

addClose.onclick = () => {
  addModal.close();
  addForm.reset();
};

search.oninput = () => {
  let value = search.value;
  searchProduct(value);
}

filtercompany.onchange = () => {
    let companyfiltervalue = filtercompany.value
    filterByCompany(companyfiltervalue);
}
filterprice.onchange = () => {
    let pricefiltervalue = filterprice.value;
    valuerange.innerHTML = pricefiltervalue;

    if (pricefiltervalue == 0) {
        Data();
    } else {
        filterByPrice(pricefiltervalue);
    }
};
valuerange.innerHTML = filterprice.value;