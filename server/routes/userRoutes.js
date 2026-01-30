const env = require('dotenv')
env.config()
const express = require('express')
const router = express.Router()
const authenticateUser = require('../middleware/authenticateUser')
const Sales = require('../models/sales')
// Controller
const {
	SignUp,
	SignIn,
	DeleteUser,
	wishlistIds,
	CartIds,
	AddToWishlist,
	AddToCart,
	removeFromWishlist,
	removeFromCart,
	wishlist,
	cart,
	getAddresses,
	addAddress,
	updateAddress,
	deleteAddress,
	orders,
	AddProfilePicture,
	updateProfilePicture,
	getUserData,
	getUserRole,
	updateUserData,
	deleteProfilePicture,
	addSearchHistory,
	getSearchHistory,
	deleteSearchHistory,
	saveBlogs,
	getSavedBlogs,
	unSaveBlogs,
	isBlogSaved,
} = require('./controllers/User/usersController')

const validateInput = (req, res, next) => {
	const { phoneNumber } = req.body
	// Check for required fields
	if (process.env.ENVIRONMENT !== 'DEV' && !phoneNumber) {
		return res.status(400).json({ message: 'Missing required fields' })
	}
	// Additional validation checks if needed
	next()
}

// Sign-up
//! DEPRECATED ROUTE
// router.post('/api/signup', SignUp)

// Sign-in
router.post('/api/signin', validateInput, SignIn)

// Delete user
router.delete('/api/user', authenticateUser(['customer', 'admin']), DeleteUser)

router.get(
	'/api/wishlistids',
	authenticateUser(['customer', 'admin']),
	wishlistIds
)

router.post(
	'/api/saveBlog/:blogId',
	authenticateUser(['customer', 'admin']),
	saveBlogs
)

router.get(
	'/api/isBlogSaved/:blogId',
	authenticateUser(['customer', 'admin']),
	isBlogSaved
)

router.post(
	'/api/unSaveBlog/:blogId',
	authenticateUser(['customer', 'admin']),
	unSaveBlogs
)

router.get(
	'/api/getSavedBlogs',
	authenticateUser(['customer', 'admin']),
	getSavedBlogs
)

router.get('/api/cartids', authenticateUser(['customer', 'admin']), CartIds)

router.post(
	'/api/wishlist',
	authenticateUser(['customer', 'admin']),
	AddToWishlist
)

router.post(
	'/api/addToCart',
	authenticateUser(['customer', 'admin']),
	AddToCart
)

router.delete(
	'/api/wishlist',
	authenticateUser(['customer', 'admin']),
	removeFromWishlist
)

router.delete(
	'/api/removeFromCart',
	authenticateUser(['customer', 'admin']),
	removeFromCart
)

// Wishlist by using aggregation
router.get('/api/wishlist', authenticateUser(['customer', 'admin']), wishlist)

// cart by using aggregation
router.get('/api/cart', authenticateUser(['customer', 'admin']), cart)

router.get(
	'/api/getAddresses',
	authenticateUser(['customer', 'admin']),
	getAddresses
)

router.post(
	'/api/addAddress',
	authenticateUser(['customer', 'admin']),
	addAddress
)

router.put(
	'/api/updateAddress',
	authenticateUser(['customer', 'admin']),
	updateAddress
)

router.delete(
	'/api/deleteAddress',
	authenticateUser(['customer', 'admin']),
	deleteAddress
)

router.get('/api/orders', authenticateUser(['customer', 'admin']), orders)

//Add Profile picture
router.post(
	'/api/profilePics',
	authenticateUser(['customer', 'admin']),
	AddProfilePicture
)

router.put(
	'/api/profilePics',
	authenticateUser(['customer', 'admin']),
	updateProfilePicture
)

router.get(
	'/api/userData',
	authenticateUser(['customer', 'admin']),
	getUserData
)

router.put(
	'/api/userData',
	authenticateUser(['customer', 'admin']),
	updateUserData
)

router.get(
	'/api/userRole',
	authenticateUser(['customer', 'admin']),
	getUserRole
)

//delete profile photo
router.delete(
	'/api/profilePics',
	authenticateUser(['customer', 'admin']),
	deleteProfilePicture
)

router.post(
	'/api/addSearchHistory',
	authenticateUser(['customer', 'admin']),
	addSearchHistory
)

// cart by using aggregation
router.get(
	'/api/searchHistory',
	authenticateUser(['customer', 'admin']),
	getSearchHistory
)

router.delete(
	'/api/removeSearchHistory',
	authenticateUser(['customer', 'admin']),
	deleteSearchHistory
)

router.get('/api/getOrderbyID/:orderId', async (req, res) => {
	const { orderId } = req.params
	const ord = 'OID' + String(orderId)
	const order = await Sales.find({ orderId: ord })
	res.status(200).json({ order })
})

module.exports = router
