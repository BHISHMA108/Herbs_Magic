import axios from "axios";
const API_URL = "/api/";

// Get Cart
const getCart = async (token: string) => {
  const Token = localStorage.getItem("user");
  const config = {
    headers: {
      Authorization: `Bearer ${Token}`,
    },
  };
  const response = await axios.get(API_URL + "cartids", config);
  return response.data;
};

// Add to Cart
const addToCart = async (productData: object, token: string) => {
  const Token = localStorage.getItem("user");

  const config = {
    headers: {
      Authorization: `Bearer ${Token}`,
    },
  };

  const response = await axios.post(API_URL + "addToCart", productData, config);
  return response.data;
};

// Remove from Cart
const removeFromCart = async (productData: object, token: string) => {
  const response = await axios.delete(API_URL + "removeFromCart", {
    headers: {
      Authorization: `Bearer ${token}`, // Use the passed token instead of localStorage
    },
    data: productData, // Include the payload for DELETE request
  });
  return response.data;
};

const cartService = {
  getCart,
  addToCart,
  removeFromCart,
};
export default cartService;
