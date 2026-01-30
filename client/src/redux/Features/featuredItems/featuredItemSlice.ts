import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import {AxiosError} from 'axios'
import featuredItemService from './featuredItemService'
interface initialState  {
    featuredItem: string[] 
    isError: boolean
    isSuccess: boolean
    isLoading: boolean
    message: string
}
const initialState: initialState = {
    featuredItem: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message:''
}

// Get featuredItem
export const featuredItem = createAsyncThunk(
    "featuredItem/featuredItem",
    async (_, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await featuredItemService.featuredItem(token)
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

// Add to FeaturedItem
export const addFeaturedItem = createAsyncThunk(
    "featuredItem/addFeaturedItem",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        // console.log(userData)
        return await featuredItemService.addFeaturedItem(userData,token)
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


// Remove from featuredItem
export const removeFeaturedItem = createAsyncThunk(
    "featuredItem/removeFeaturedItem",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await featuredItemService.removeFeaturedItem(userData,token)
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


export const featuredItemSlice = createSlice({
    name: 'featuredItem',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.featuredItem = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(featuredItem.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(featuredItem.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.featuredItem = action.payload.featuredItem;
            })
            .addCase(featuredItem.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload.message ;
                state.featuredItem = [];
            })
            .addCase(addFeaturedItem.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(addFeaturedItem.fulfilled, (state, action:PayloadAction<{productId:string, message: string}>) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.featuredItem.push(action.payload.productId);
                state.message = action.payload.message;
             })
             .addCase(addFeaturedItem.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
             .addCase(removeFeaturedItem.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(removeFeaturedItem.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.featuredItem = action.payload.featuredItem;
                state.message = action.payload.message;
             })
             .addCase(removeFeaturedItem.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
    }
})
export const { reset } = featuredItemSlice.actions;
export default featuredItemSlice.reducer;