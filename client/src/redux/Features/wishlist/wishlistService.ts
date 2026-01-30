import axios from 'axios';
const API_URL = '/api/wishlist/';

// Get Wishlist
const getWishList = async (token: string) => {
    const Token = localStorage.getItem("user");
    const config = {
        headers: { Authorization: `Bearer ${Token}` },
    };
    const response = await axios.get(API_URL, config);
    return response.data;
};

// Add to Wishlist
const addToWishList = async (productData: object, token: string) => {
    const Token = localStorage.getItem("user");
    const config = {
        headers: { Authorization: `Bearer ${Token}` },
    };
    const response = await axios.post(API_URL, productData, config);
    return response.data;
};

// Remove from Wishlist
const removeFromWishlist = async (productData: object, token: string) => {
    const Token = localStorage.getItem("user");
    const response = await axios.delete(API_URL, {
        headers: { Authorization: `Bearer ${Token}` },
        data: productData,
    });
    return response.data;
};

const wishlistService = { getWishList, addToWishList, removeFromWishlist };
export default wishlistService;