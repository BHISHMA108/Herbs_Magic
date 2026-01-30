import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import {AxiosError} from 'axios'
import wishlistService from './wishlistService';
interface initialState  {
    wishlist: string[] 
    isError: boolean
    isSuccess: boolean
    isLoading: boolean
    message: string
}
const initialState: initialState = {
    wishlist: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message:''
}

// Get Wishlist
export const getWishList = createAsyncThunk(
    "wishlist/getWishList",
    async (_, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await wishlistService.getWishList(token)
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

// Add to Wishlist
export const addToWishList = createAsyncThunk(
    "wishlist/addToWishList",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await wishlistService.addToWishList(userData,token)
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


// Remove from Wishlist
export const removeFromWishList = createAsyncThunk(
    "wishlist/removeFromWishList",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await wishlistService.removeFromWishlist(userData,token)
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


export const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.wishlist = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getWishList.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(getWishList.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.wishlist = action.payload.wishlist;
            })
            .addCase(getWishList.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload.message ;
                state.wishlist = [];
            })
            .addCase(addToWishList.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(addToWishList.fulfilled, (state, action:PayloadAction<{productId:string, message: string}>) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.wishlist.push(action.payload.productId);
                state.message = action.payload.message;
             })
             .addCase(addToWishList.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
             .addCase(removeFromWishList.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(removeFromWishList.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.wishlist = action.payload.wishlist;
                state.message = action.payload.message;
             })
             .addCase(removeFromWishList.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
    }
})
export const { reset } = wishlistSlice.actions;
export default wishlistSlice.reducer;