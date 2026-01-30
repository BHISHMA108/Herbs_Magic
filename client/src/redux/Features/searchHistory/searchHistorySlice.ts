import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import {AxiosError} from 'axios'
import searchHistoryService from './searchHistoryService'
interface initialState  {
    searchHistory: string[] 
    isError: boolean
    isSuccess: boolean
    isLoading: boolean
    message: string
}
const initialState: initialState = {
    searchHistory: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message:''
}

// Get searchHistory
export const searchHistory = createAsyncThunk(
    "searchHistory/searchHistory",
    async (_, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await searchHistoryService.searchHistory(token)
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

// Add to SearchHistory
export const addSearchHistory = createAsyncThunk(
    "searchHistory/addSearchHistory",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        // console.log(userData)
        return await searchHistoryService.addSearchHistory(userData,token)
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


// Remove from searchHistory
export const removeSearchHistory = createAsyncThunk(
    "searchHistory/removeSearchHistory",
    async (userData:object, thunkAPI:any) => {
       try {
        const token = await thunkAPI.getState().auth.user
        return await searchHistoryService.removeSearchHistory(userData,token)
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


export const searchHistorySlice = createSlice({
    name: 'searchHistory',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.searchHistory = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchHistory.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(searchHistory.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.searchHistory = action.payload.searchHistory;
            })
            .addCase(searchHistory.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload.message ;
                state.searchHistory = [];
            })
            .addCase(addSearchHistory.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(addSearchHistory.fulfilled, (state, action:PayloadAction<{productId:string, message: string}>) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.searchHistory.push(action.payload.productId);
                state.message = action.payload.message;
             })
             .addCase(addSearchHistory.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
             .addCase(removeSearchHistory.pending, (state, action) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
             })
             .addCase(removeSearchHistory.fulfilled, (state, action) => {
                state.isError = false;
                state.isLoading = false;
                state.isSuccess = true;
                state.searchHistory = action.payload.searchHistory;
                state.message = action.payload.message;
             })
             .addCase(removeSearchHistory.rejected, (state, action:any) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload.message;
             })
    }
})
export const { reset } = searchHistorySlice.actions;
export default searchHistorySlice.reducer;