import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import {AxiosError} from 'axios'
import cartService from './cartService'
interface initialState  {
    cart: string[] 
    isError: boolean
    isSuccess: boolean
    isLoading: boolean
    message: string
}
const initialState: initialState = {
    cart: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message:''
}

// Get Cart
export const getCart = createAsyncThunk(
    "cart/getCart",
    async (_, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await cartService.getCart(token)
        //   return await wi.register(user);
       } catch (error:Error | AxiosError | any) {
          console.log(error);
          const message =
             (error.response &&
                error.response.data &&
                error.response.data.message) ||
             error.message ||
             error.toString();
          return thunkAPI.rejectWithValue(message);
       }
    }
 );

// Add to Cart
export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
         //console.log(userData);
        return await cartService.addToCart(userData,token)
        //   return await wi.register(user);
       } catch (error:Error | AxiosError | any) {
          console.log(error);
          const message =
             (error.response &&
                error.response.data &&
                error.response.data.message) ||
             error.message ||
             error.toString();
          return thunkAPI.rejectWithValue(message);
       }
    }
 );


// Remove from Cart
export const removeFromCart = createAsyncThunk(
    "cart/removeFromCart",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await cartService.removeFromCart(userData,token)
       } catch (error:Error | AxiosError | any) {
          console.log(error);
          const message =
             (error.response &&
                error.response.data &&
                error.response.data.message) ||
             error.message ||
             error.toString();
          return thunkAPI.rejectWithValue(message);
       }
    }
 );


export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.cart = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCart.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(getCart.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.cart = action.payload.cart;
            })
            .addCase(getCart.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload.message ;
                state.cart = [];
            })
            .addCase(addToCart.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(addToCart.fulfilled, (state, action:PayloadAction<{productId:string, message: string}>) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.cart.push(action.payload.productId);
                state.message = action.payload.message;
             })
             .addCase(addToCart.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
             .addCase(removeFromCart.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(removeFromCart.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.cart = action.payload.cart;
                state.message = action.payload.message;
             })
             .addCase(removeFromCart.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
    }
})
export const { reset } = cartSlice.actions;
export default cartSlice.reducer;