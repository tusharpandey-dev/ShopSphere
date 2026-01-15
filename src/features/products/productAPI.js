import axios from "axios";

export const fetchProductsAPI = async () => {
  const res = await axios.get("https://dummyjson.com/products?limit=100");
  return res.data.products;
};
