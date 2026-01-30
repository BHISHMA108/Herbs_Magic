import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import authService from './authService'
let user
if (typeof window !== 'undefined') {
	try {
        const storedUser = localStorage.getItem('user');
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
        console.error("Error parsing user data:", error);
        user = null;
    }
}
// const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') || '') : null

export interface initialState {
	user: any | null
	isError: boolean
	isSuccess: boolean
	isLoading: boolean
	message: string
}
const initialState: initialState = {
	user: user ? user : null,
	isError: false,
	isSuccess: false,
	isLoading: false,
	message: '',
}

// Register user
// export const register = createAsyncThunk(
//     "auth/register",
//     async (user:object, thunkAPI) => {
//        try {
//           return await authService.register(user);
//        } catch (error:Error | AxiosError | any) {
//           console.log(error);
//           const message =
//              (error.response &&
//                 error.response.data &&
//                 error.response.data.message) ||
//              error.message ||
//              error.toString();
//           return thunkAPI.rejectWithValue(message);
//        }
//     }
//  );

export const logout = createAsyncThunk('auth/logout', async () => {
	await authService.logout()
})

// Login user
export const login = createAsyncThunk(
	'auth/login',
	async (user: object, thunkAPI) => {
		try {
			return await authService.login(user)
		} catch (error: Error | AxiosError | any) {
			const message =
				(error.response &&
					error.response.data &&
					error.response.data.message) ||
				error.message ||
				error.toString()
			return thunkAPI.rejectWithValue(message)
		}
	}
)

export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		reset: (state) => {
			state.isLoading = false
			state.isSuccess = false
			state.isError = false
			state.message = ''
			state.user = null
		},
	},
	extraReducers: (builder) => {
		builder
			// .addCase(register.pending, (state) => {
			// 	state.isLoading = true
			// 	state.isSuccess = false
			// 	state.isError = false
			// 	state.message = ''
			// })
			// .addCase(register.fulfilled, (state, action) => {
			// 	state.isError = false
			// 	state.isLoading = false
			// 	state.isSuccess = true
			// 	state.user = action.payload
			// })
			// .addCase(register.rejected, (state, action: any) => {
			// 	state.isLoading = false
			// 	state.isError = true
			// 	state.message = action.payload
			// 	state.user = null
			// })
			.addCase(logout.fulfilled, (state) => {
				state.user = null
			})
			.addCase(login.pending, (state) => {
				state.isLoading = true
				state.isError = false
				state.isSuccess = false
				state.message = ''
			})
			.addCase(login.fulfilled, (state, action) => {
				state.isError = false
				state.isLoading = false
				state.isSuccess = true
				state.user = action.payload
			})
			.addCase(login.rejected, (state, action: any) => {
				state.isLoading = false
				state.isError = true
				state.message = action.payload
				state.user = null
			})
	},
})

export const { reset } = authSlice.actions
export default authSlice.reducer
