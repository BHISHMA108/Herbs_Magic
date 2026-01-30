import axios from 'axios';
const API_URL = '/api/';

// Get Cart
const searchHistory = async(token:string) =>{
    const config = {
        headers: {
           Authorization: `Bearer ${token}`,
        },
     };
     const response = await axios.get(
        API_URL + "searchHistory",
        config
     );
     return response.data
}

// Add to Cart
const addSearchHistory = async(productData: object,token:string) =>{
    const config = {
        headers: {
           Authorization: `Bearer ${token}`,
        },
     };
     const response = await axios.post(
        API_URL + "addSearchHistory",
        productData,
        config
     );
     return response.data
}

// Remove from Cart

const removeSearchHistory = async (productData:object, token:string) => {
    const response = await axios.delete(
       API_URL + "removeSearchHistory",{
          headers:{
             Authorization: `Bearer ${token}`
          },
          data:productData
       }  
    );
    return response.data
 };

const searchHistoryService = {
    searchHistory,
    addSearchHistory,
    removeSearchHistory
}
export default searchHistoryService