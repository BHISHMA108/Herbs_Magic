import axios from 'axios'

const API_URL = '/api/'

// Register user
//! DEPRECATED
// const register = async (signUpData: object) => {
// 	const response = await axios.post(API_URL + 'signup', signUpData)

// 	if (response.data) {
// 		localStorage.setItem('user', JSON.stringify(response.data.token))
// 	}

// 	return response.data.token
// }

// Logout user
const logout = () => {
	localStorage.removeItem('user')
}

const login = async (userData: object) => {
	const response = await axios.post(API_URL + 'signin', userData)

	if (response.data && response.data.token) {
    localStorage.setItem("user", response.data.token);
    localStorage.setItem("authToken", response.data.token);
  } else {
    console.warn("Login response does not contain token:", response.data);
  }
	

	return response
}

const authService = {
	// register,
	logout,
	login,
}

export default authService
