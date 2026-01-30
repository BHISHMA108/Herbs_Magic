import {configureStore} from '@reduxjs/toolkit';
import authReducer from './Features/auth/authSlice'
import wishListReducer from './Features/wishlist/wishlistSlice'
import cartReducer from './Features/cart/cartSlice'
import orderReducer from './Features/order/orderSlice'
import likesReducer from "./Features/likes/likesSlice"; // Import Likes Reducer

export const store = configureStore({
    reducer: {
        auth: authReducer,
        wishlist: wishListReducer,
        cart: cartReducer,
        order: orderReducer,
        likes: likesReducer, // Add the likes reducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch