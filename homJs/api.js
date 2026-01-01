import { render } from "./get.js";
let api = "https://6889b24b4c55d5c739532527.mockapi.io/Carta";

export async function getData() {
  try {
    let res = await axios.get(api);
    render(res.data);
  } catch (error) {
    console.log(error);
  }
}
