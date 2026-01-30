import axios from 'axios';
const API_URL = '/api/';

// Get Cart
const featuredItem = async(token:string) =>{
    const config = {
        headers: {
           Authorization: `Bearer ${token}`,
        },
     };
     const response = await axios.get(
        API_URL + "featuredItem",
        config
     );
     return response.data
}

// Add to Cart
const addFeaturedItem = async(productData: object,token:string) =>{
    const config = {
        headers: {
           Authorization: `Bearer ${token}`,
        },
     };
     const response = await axios.post(
        API_URL + "addFeaturedItem",
        productData,
        config
     );
     return response.data
}

// Remove from Cart

const removeFeaturedItem = async(productData: object,token:string) =>{
   const config = {
       headers: {
          Authorization: `Bearer ${token}`,
       },
    };
    const response = await axios.post(
       API_URL + "removeFeaturedItem",
       productData,
       config
    );
    return response.data
}

const featuredItemService = {
    featuredItem,
    addFeaturedItem,
    removeFeaturedItem
}
export default featuredItemService