import { rand } from "./get.js";
let api = "https://6889b24b4c55d5c739532527.mockapi.io/Carta";

export async function Data() {
  try {
    let res = await axios.get(api);
    rand(res.data);
  } catch (error) {
    console.log(error);
  }
}
export async function deleteData(id) {
  try {
    await axios.delete(`${api}/${id}`);
    Data();
  } catch (error) {
    console.log(error);
  }
}

export async function Addproduct(obj) {
  try {
    await axios.post(api, obj);
    Data();
  } catch (error) {
    console.log(error);
  }
}

export async function editproduct(id, data) {
  try {
    await axios.put(`${api}/${id}`, data);
    Data();
  } catch (error) {
    console.log(error);
  }
}

export async function searchProduct(value) {
  try {
    let res = await axios.get(api);
    let filteredData = res.data.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    rand(filteredData);
  } catch (error) {
    console.log(error);
  }
}

export async function filterByCompany(value) {
  try {
    let res = await axios.get(`${api}?company=${value}`);
    rand(res.data);
  } catch (error) {
    console.log(error);
  }
}

export async function filterByPrice(value) {
  try {
    let res = await axios.get(`${api}?price=${value}`);
    rand(res.data);
  } catch (error) {
    console.log(error);
  }
}
