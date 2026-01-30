const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
	profilePhoto: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'profilePic',
	},
	firstName: {
		type: String,
	},
	lastName: {
		type: String,
	},
	address: [
		{
			Type: String,
			Name: String,
			Phone: String,
			Pincode: Number,
			Landmark: String,
			Locality: String,
			Address: String,
			State: String,
			AlternatePhone: String,
			City: String,
			AddrType: String,
		},
	],
	phone: {
		required: true,
		type: String,
		unique: true,
	},
	email: {
		type: String,
		sparse: true,
	},
	username: {
		type: String,
	},
	gender: {
		type: String,
	},
	password: {
		type: String,
	},
	creditPoints: {
		type: Number,
		default: 0,
	},
	token: {
		type: String,
	},
	subscribedNewsletter: {
		type: Boolean,
		default: false,
	},
	subscriptionStatus: {
		type: String,
		default: null,
	},
	role: {
		type: String,
		default: 'customer',
	},
	cart: [
		{
			product: {
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Product',
			},
			productQuantity: {
				type: Number,
			},
		},
	],
	wishlist: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Product',
		},
	],
	orders: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Sale',
		},
	],
	searchHistory: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Product',
		},
	],

	savedBlogs: {
		type: [mongoose.Schema.Types.ObjectId],
		ref: 'Blog',
		default: [],
	},

	coins: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Coins',
	},
})

const User = mongoose.model('User', userSchema)
module.exports = User
