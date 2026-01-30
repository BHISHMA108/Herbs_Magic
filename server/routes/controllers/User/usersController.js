const env = require('dotenv')
env.config()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../../../models/user')
const Sale = require('../../../models/sales')
const SECRET_KEY = process.env.SECRET_KEY
const Product = require('../../../models/product')
const profilePic = require('../../../models/profilePic')
const Coins = require('../../../models/coins')

const logCoinsClaimedToExcel = require('./logsController/logCoinsClaimed')
const logRegistrationToExcel = require('./logsController/logRegistrationToExcel')
const logLoginToExcel = require('./logsController/logLoginToExcel')
const logWishList = require('./logsController/logAddtoWishlist')
const logAddToCart = require('./logsController/logAddToCart')
const logSearchedProduct = require('./logsController/logSearchedProduct')
const nodemailer = require('nodemailer')
const verifyOtp = require('../../../helpers/verifyOtp')

const EMAIL_ID = process.env.EMAIL
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD
const ENVIRONMENT = process.env.ENVIRONMENT

function convertPhoneNumber(input) {
	const digitsOnly = input.replace(/\D/g, '')
	if (digitsOnly.length === 10) {
		return '91' + digitsOnly
	}
	return digitsOnly
}
function generateOtp() {
	return crypto.randomInt(100000, 999999)
}
const OTPVerification = require('../../../models/verification/phone')

// Sign-up
//! DEPRECATED FUNCTION
// const SignUp = async (req, res) => {
// 	try {
// 		const {
// 			firstName,
// 			lastName,
// 			email,
// 			phone,
// 			username,
// 			password,
// 			gender,
// 		} = req.body

// 		const userExists = await User.findOne({ email })

// 		if (userExists) {
// 			throw new Error('Email already exists')
// 		}

// 		// Hash password
// 		const salt = await bcrypt.genSalt(10)
// 		const hashedPassword = await bcrypt.hash(password, salt)

// 		// create user
// 		let user

// 		try {
// 			user = await User.create({
// 				firstName: firstName,
// 				lastName: lastName,
// 				gender: gender,
// 				phone: phone,
// 				email: email,
// 				username: username,
// 				password: hashedPassword,
// 			})

// 			// Creating coins for the user
// 			const coins = await Coins.create({
// 				user: user._id,
// 				gold_coins: 3000,
// 				silver_coins: 0,
// 			})

// 			// Update user with coins reference
// 			user.coins = coins._id
// 			// log coins claimed to excel
// 			logCoinsClaimedToExcel(
// 				email,
// 				username,
// 				'Gold',
// 				3000,
// 				'Signup on HerbsMagic'
// 			)

// 			await user.save()
// 			signUpMail(firstName + ' ' + lastName, email)
// 		} catch (error) {
// 			let key
// 			if (Object.keys(error.keyValue)[0] === 'phone') {
// 				key = 'Phone number'
// 			} else if (Object.keys(error.keyValue)[0] === 'username') {
// 				key = 'Username'
// 			}
// 			throw new Error(` ${key} is already in use`)
// 		}

// 		if (user) {
// 			const token = jwt.sign({ user }, SECRET_KEY)

// 			let returnUser = {
// 				...user._doc,
// 				token,
// 			}
// 			delete returnUser.password

// 			logRegistrationToExcel(email, username, gender)

// 			res.status(200).json(returnUser)
// 		} else {
// 			throw new Error('Invalid User data')
// 		}
// 	} catch (error) {
// 		if (!error.message) {
// 			res.status(400).json({ message: 'Something went wrong' })
// 		} else {
// 			res.status(400).json({ message: error.message })
// 		}
// 	}
// }

const signUpMail = (name, email) => {
	try {
		// console.log(name, email);
		// const transporter = nodemailer.createTransport({
		//     service: 'gmail',
		//     auth: {
		//     user: 'burner8329@gmail.com',
		//     pass: 'gwjg gxiu yayt ulag',
		//     },
		//     secure: true,
		// });

		const transporter = nodemailer.createTransport({
			host: 'smtp.hostinger.com',
			port: 465,
			secure: true,
			auth: {
				user: EMAIL_ID,
				pass: EMAIL_PASSWORD,
			},
		})

		const mailData = {
			from: EMAIL_ID,
			to: String(email),
			subject: `Welcome to Herbs Magic🌿`,
			text: '',
			html: `
        Dear ${name},
        <br />
        <br />
        Welcome to Herbs Magic🌿! We're excited to have you join our community dedicated to natural beauty and wellness.
        <br />
        <br />
        
        At Herbs Magic, we believe in the power of nature to enhance your skincare, haircare, and overall well-being. As a new member, you now have access to our wide range of natural, chemical-free Ayurvedic cosmetics products, meticulously crafted to deliver effective results while respecting your skin and the environment.
        <br />
        <br />
        
        Explore our website to discover our curated selection of products designed to nourish and rejuvenate your skin, hair, and body. Whether you're looking for skincare essentials, hair care solutions, wellness products, or body care treats, we have something special for everyone.
        <br />
        <br />
        
        If you have any questions or need assistance while browsing our website, don't hesitate to reach out to our friendly customer service team. We're here to ensure your experience with Herbs Magic is seamless and enjoyable.
        <br />
        <br />
        
        Thank you for choosing Herbs Magic for your natural beauty and wellness journey. We're excited to be a part of your holistic approach to self-care.
        <br/>
        <br/>
        
        Warm regards,
        <br/>
        <br/>
        
        Customer Service Team
        <br/>
        <br/>
        Herbs Magic Ecommerce Website`,
		}

		transporter.sendMail(mailData, function (err, info) {
			if (err) console.log(err)
			// else
			// res.status(200).json({message: 'Mail Sent Successfully'});
		})
		// res.status(200).json({message: 'Mail Sent Successfully'});
	} catch (error) {
		console.error(error)
	}
}

// Sign-in
const SignIn = async (req, res) => {
	try {
		// Check if environment is DEV and skip OTP verification if true
		if (process.env.ENVIRONMENT === 'DEV') {
			const { phoneNumber, username } = req.body

			let user = await User.findOne({ phone: phoneNumber }).populate('')

			if (!user) {
				user = await User.create({
					phone: phoneNumber,
					role: 'admin',
					email: `${(Math.random() + 1)
						.toString(36)
						.substring(7)}@gmail.com`,
					username: `testUser_${(Math.random() + 1)
						.toString(36)
						.substring(7)}`,
				})

				// Creating coins for the user
				const coins = await Coins.create({
					user: user._id,
					gold_coins: 3000,
					silver_coins: 0,
				})

				// Update user with coins reference
				user.coins = coins._id

				// Log coins claimed to excel
				logCoinsClaimedToExcel(
					phoneNumber,
					username,
					'Gold',
					3000,
					'Signup on HerbsMagic'
				)

				await user.save()
			}

			// Create a JWT token
			const token = jwt.sign({ user }, SECRET_KEY)

			let returnUser = {
				...user._doc,
				token,
			}
			delete returnUser.password

			logLoginToExcel(user.email, user.firstName, user.gender)

			return res.status(200).json(returnUser)
		}

		// Proceed with normal OTP verification if not in DEV environment
		const { phoneNumber, otp, username } = req.body
		const obj = {
			number: phoneNumber,
			otp: Number(otp),
		}

		const verificationResult = await verifyOtp(
			obj.number,
			obj.otp,
			convertPhoneNumber,
			OTPVerification
		)

		if (verificationResult.status !== 200) {
			return res
				.status(verificationResult.status)
				.json(verificationResult.json)
		}

		const response = verificationResult.json

		let user = await User.findOne({ phone: phoneNumber }).populate('')

		if (!user) {
			user = await User.create({ phone: phoneNumber })

			// Creating coins for the user
			const coins = await Coins.create({
				user: user._id,
				gold_coins: 3000,
				silver_coins: 0,
			})

			// Update user with coins reference
			user.coins = coins._id

			// Log coins claimed to excel
			logCoinsClaimedToExcel(
				phoneNumber,
				username,
				'Gold',
				3000,
				'Signup on HerbsMagic'
			)

			await user.save()

			const token = jwt.sign({ user }, SECRET_KEY);
			let returnUser = { ...user._doc, token };
			delete returnUser.password;
			
			return res.status(200).json(returnUser);
		}

		// Create a JWT token
		const token = jwt.sign({ user }, SECRET_KEY)

		let returnUser = {
			...user._doc,
			token,
		}
		delete returnUser.password

		logLoginToExcel(user.email, user.firstName, user.gender)

		res.status(200).json(returnUser)
	} catch (error) {
		if (!error.message) {
			res.status(400).json({ message: 'Something went wrong' })
			console.log('e1')
		} else {
			res.status(400).json({ message: error.message })
			console.log(error.message)
		}
	}
}

// Delete user
const DeleteUser = async (req, res) => {
	try {
		const userId = req.user._id
		// console.log(userId);
		// Delete the user from the database
		await User.findByIdAndDelete(userId)

		res.status(200).json({ message: 'User deleted successfully' })
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

const wishlistIds = async (req, res) => {
	try {
		const userr = req.user
		const userId = userr._id
		const user = await User.findById(userId)
		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}
		return res.status(200).json({ wishlist: user.wishlist })
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

const CartIds = async (req, res) => {
	try {
		const userr = req.user
		const userId = userr._id
		const user = await User.findById(userId)
		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}
		return res.status(200).json({ cart: user.cart })
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

const AddToWishlist = async (req, res) => {
	try {
		const userr = req.user
		const userId = userr._id
		const { productID } = req.body
		const product = await Product.findOne({ productID: productID })
		const productId = product._id
		const productName = product.productName
		// Find the user by userId
		// await Product.findByIdAndUpdate(
		//   productId,
		//   { $inc: { wishlistlog: 1 } }, // Increment views field by 1
		//   { new: true }, // To return the updated document
		//   console.log(productID)
		// )

		const user = await User.findById(userId)
		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}
		// Check if the product already exists in the wishlist
		if (user.wishlist.includes(productId)) {
			return res
				.status(400)
				.json({ message: 'Product already in wishlist' })
		}

		logWishList(productId, productName, user.username, userr.email)
		// Add the product to the wishlist
		user.wishlist.push(productId)
		await user.save()
		res.status(200).json({
			productId: productId,
			message: 'Product added to wishlist successfully',
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

const AddToCart = async (req, res) => {
	try {
		const userr = req.user
		const userId = userr._id
		const { productID, productQuantity } = req.body
		console.log(productID)
		const product = await Product.findOne({ productID: productID })
		const productId = product._id
		const productName = product.productName

		const user = await User.findById(userId)

		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}

		// Check if the product already exists in the cart
		if (user.cart.includes(productId)) {
			return res.status(400).json({ message: 'Product already in cart' })
		}

		logAddToCart(productId, productName, user.username, user.email)

		// Add the product to the cart
		console.log(productQuantity)
		let productQty = Number(productQuantity)
		user.cart.push({ product: productId, productQuantity: productQty })
		await user.save()

		res.status(200).json({
			productId: productId,
			message: 'Product added to cart successfully',
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

const removeFromWishlist = async (req, res) => {
	try {
		const user = req.user

		const { productID } = req.body

		const prod = await Product.findOne({ productID: productID })
		const productId = prod._id

		User.findOneAndUpdate(
			{ _id: user._id },
			{
				$pull: { wishlist: productId },
			},
			{
				new: true,
			}
		).then((po) => {
			let wishlist = po.wishlist
			res.json({
				message: 'Successfully removed from Wishlist',
				wishlist: wishlist,
			})
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

const removeFromCart = async (req, res) => {
	try {
		const user = req.user
		const { productID } = req.body
		console.log(productID)
		const prod = await Product.findOne({ productID: productID })
		console.log(prod)
		const productId = prod._id
		console.log(productId)
		User.findOneAndUpdate(
			{ _id: user._id },
			{ $pull: { cart: { product: productId } } },
			{
				new: true,
			}
		).then((po) => {
			let cart = po.cart
			res.json({
				message: 'Successfully removed from Cart',
				cart: cart,
			})
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

// Wishlist by using aggregation
const wishlist = async (req, res) => {
	console.log('wishlistCalled')
	try {
		const userIdFromFrontend = req.user._id // Replace with the actual user ID from the frontend

		User.aggregate([
			{ $match: { _id: userIdFromFrontend } },
			{
				$unwind: '$wishlist',
			},
			{
				$lookup: {
					from: 'products', // The name of the Product model collection in MongoDB
					localField: 'wishlist',
					foreignField: '_id',
					as: 'wishlistDetails',
				},
			},
			{
				$unwind: '$wishlistDetails',
			},
			{
				$lookup: {
					from: 'images', // The name of the Image model collection in MongoDB
					localField: 'wishlistDetails.image',
					foreignField: '_id',
					as: 'imageDetails',
				},
			},
			{
				$project: {
					_id: '$wishlistDetails._id',
					productID: '$wishlistDetails.productID',
					productName: '$wishlistDetails.productName',
					image: { $arrayElemAt: ['$imageDetails', 0] },
					sellingPrice: '$wishlistDetails.sellingPrice',
					averageReview: '$wishlistDetails.review.averageReview',
				},
			},
			{
				$addFields: {
					'image.imageData': {
						$arrayElemAt: ['$image.imageData', 0],
					},
				},
			},
		])
			.exec()
			.then((result) => {
				res.json({ wishlist: result })
			})
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

// cart by using aggregation
const cart = async (req, res) => {
	try {
		const userIdFromFrontend = req.user._id // Replace with the actual user ID from the frontend

		User.aggregate([
			{ $match: { _id: userIdFromFrontend } },
			{
				$unwind: '$cart',
			},
			{
				$lookup: {
					from: 'products', // The name of the Product model collection in MongoDB
					localField: 'cart.product',
					foreignField: '_id',
					as: 'cartDetails',
				},
			},
			{
				$unwind: '$cartDetails',
			},
			{
				$lookup: {
					from: 'images', // The name of the Image model collection in MongoDB
					localField: 'cartDetails.image',
					foreignField: '_id',
					as: 'imageDetails',
				},
			},
			{
				$project: {
					_id: '$cartDetails._id',
					productID: '$cartDetails.productID',
					productName: '$cartDetails.productName',
					mrpPrice: '$cartDetails.mrpPrice',
					gst: '$cartDetails.gst',
					sellingPrice: '$cartDetails.sellingPrice',
					offerPrice: '$cartDetails.offerPrice',
					image: { $arrayElemAt: ['$imageDetails', 0] },
					averageReview: '$cartDetails.review.averageReview',
					productQuantity: '$cart.productQuantity',
				},
			},
			{
				$addFields: {
					'image.imageData': {
						$arrayElemAt: ['$image.imageData', 0],
					},
				},
			},
		])
			.exec()
			.then((result) => {
				res.json({ cart: result })
			})
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const getAddresses = async (req, res) => {
	try {
		const userId = req.user._id
		const user = await User.findById(userId).select('address').populate({
			path: 'address',
		})
		// console.log(user)
		res.status(200).json(user.address)
	} catch (error) {
		res.status(500).json({ error: 'Internal server error' })
	}
}

const addAddress = async (req, res) => {
	try {
		const userId = req.user._id // Assuming you have authentication middleware
		const {
			Name,
			Phone,
			Pincode,
			Landmark,
			Locality,
			Address,
			State,
			AlternatePhone,
			City,
			AddrType,
		} = req.body
		const addressData = {
			Name,
			Phone,
			Pincode,
			Landmark,
			Locality,
			Address,
			State,
			AlternatePhone,
			City,
			AddrType,
		}

		const user = await User.findByIdAndUpdate(
			userId,
			{ $push: { address: addressData } },
			{ new: true }
		).select('address')

		res.status(201).json(user.address)
	} catch (error) {
		res.status(500).json({
			message: 'Incorrect details or Server error',
		})
	}
}

const updateAddress = async (req, res) => {
	try {
		const userId = req.user._id // Assuming you have authentication middleware
		const { addressId } = req.body
		const {
			Name,
			Phone,
			Pincode,
			Landmark,
			Locality,
			Address,
			State,
			AlternatePhone,
			City,
			AddrType,
		} = req.body
		const updatedAddressData = {
			Name,
			Phone,
			Pincode,
			Landmark,
			Locality,
			Address,
			State,
			AlternatePhone,
			City,
			AddrType,
		}
		console.log(updatedAddressData)
		const user = await User.findOneAndUpdate(
			{ _id: userId, 'address._id': addressId },
			{ $set: { 'address.$': updatedAddressData } },
			{ new: true }
		).select('address')

		if (!user) {
			return res.status(404).json({ message: 'Address not found' })
		}

		res.status(200).json(user.address)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

const deleteAddress = async (req, res) => {
	try {
		const userId = req.user._id // Assuming you have authentication middleware
		const { _id } = req.body

		const user = await User.findByIdAndUpdate(
			userId,
			{ $pull: { address: { _id: _id } } },
			{ new: true }
		).select('address')

		res.status(200).json(user.address)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

const orders = async (req, res) => {
	try {
		const userId = req.user._id
		const user = await User.findById(userId).populate('orders')

		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}

		const orders = user.orders

		// Populate product information within each order
		await Promise.all(
			orders.map(async (order) => {
				await Sale.populate(order, {
					path: 'orderDetails.product',
					model: 'Product', // Update this with the actual name of your Product model
					populate: [
						{ path: 'image', model: 'Image' }, // Update 'Image' with your actual Image model
						{ path: 'productDomain', model: 'ProductDomain' }, // Update 'ProductDomain' with your actual ProductDomain model
						{ path: 'productType', model: 'ProductType' }, // Update 'ProductType' with your actual ProductType model
					],
				})
			})
		)

		res.json(orders)
	} catch (error) {
		console.error(error)
		res.status(500).json({ message: 'Internal server error' })
	}
}

//Add Profile picture
const AddProfilePicture = async (req, res) => {
	try {
		const { profilePicData } = req.body
		const userName = req.user.firstName + ' ' + req.user.lastName
		const profileId = req.user._id
		const newProfilePic = new profilePic({
			profileId,
			userName,
			profilePicData,
		})
		await newProfilePic.save()

		// Update the user's profilePhoto field with the ObjectId of the newly added profilePic
		let user = await User.findOneAndUpdate(
			{ _id: profileId },
			{ profilePhoto: newProfilePic._id },
			{ new: true }
		)
		user = await User.findById(profileId).populate('profilePhoto')
		res.status(201).json({ user })
	} catch (error) {
		console.log(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const updateProfilePicture = async (req, res) => {
	try {
		const { profilePicData } = req.body
		const profileId = req.user.profilePhoto
		const existingProfilePic = await profilePic.findById(profileId)
		if (!existingProfilePic) {
			return res.status(404).json({ error: 'Profile picture not found' })
		}
		existingProfilePic.profilePicData = profilePicData
		await existingProfilePic.save()
		const user = await User.findById(req.user._id).populate('profilePhoto')
		res.json({ user })
	} catch (error) {
		console.log(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const getUserData = async (req, res) => {
	try {
		const userId = req.user._id
		// const user = await User.findById(userId).select('firstName lastName email gender phone');
		const user = await User.findById(userId)
			.select('firstName lastName email gender phone profilePhoto')
			.populate('profilePhoto', 'profilePicData')

		res.status(200).json(user)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

const saveBlogs = async (req, res) => {
	try {
		const userId = req.user._id
		const { blogId } = req.params // Extract blogId from the request parameters
		const user = await User.findById(userId)
		if (!user.savedBlogs.includes(blogId)) {
			user.savedBlogs.push(blogId)
			await user.save()
		}
		res.json(user)
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const isBlogSaved = async (req, res) => {
	try {
		const userId = req.user._id
		const { blogId } = req.params
		const user = await User.findById(userId)
		const isSaved = user.savedBlogs.includes(blogId)
		res.json({ isSaved })
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const unSaveBlogs = async (req, res) => {
	try {
		const userId = req.user._id
		const { blogId } = req.params // Extract blogId from the request parameters
		const user = await User.findById(userId)
		if (user.savedBlogs.includes(blogId)) {
			user.savedBlogs.pull(blogId)
			await user.save()
		}
		res.json(user)
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const getSavedBlogs = async (req, res) => {
	try {
		const userId = req.user._id
		const user = await User.findById(userId).populate('savedBlogs')
		res.json(user.savedBlogs)
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const updateUserData = async (req, res) => {
	try {
		const userId = req.user._id
		const data = req.body
		const user = await User.findByIdAndUpdate(userId, data, {
			new: true,
		})

		res.status(200).json(user)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

const getUserRole = async (req, res) => {
	try {
		const userId = req.user._id
		const user = await User.findById(userId).select('role')
		const role = user.role

		res.status(200).json(role)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

//delete profile photo
const deleteProfilePicture = async (req, res) => {
	try {
		const photoId = req.user.profilePhoto
		// Check if the profile picture exists
		await profilePic.findByIdAndDelete(photoId)
		// Update the user's profilePhoto field to null
		const userId = req.user._id
		await User.findByIdAndUpdate(userId, {
			$unset: { profilePhoto: 1 },
		})

		// res.json({ message: 'Profile picture deleted successfully' });
		res.status(200).json({
			message: 'Profile picture deleted successfully',
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const addSearchHistory = async (req, res) => {
	try {
		const userr = req.user
		const userId = userr._id
		const { productID } = req.body
		const product = await Product.findOne({ productID: productID })
		const productId = product._id
		const productName = product.productName

		// await Product.findByIdAndUpdate(
		//   productId,
		//   { $inc: { searchedlog: 1 } }, // Increment views field by 1
		//   { new: true } // To return the updated document
		// )
		// Find the user by userId
		const user = await User.findById(userId)

		if (!user) {
			return res.status(404).json({ message: 'User not found' })
		}

		// Add the product to the cart
		user.searchHistory.push(productId)
		await user.save()

		// logging searched product to excel:
		logSearchedProduct(productID, productName, user.username, userr.email)
		res.status(200).json({
			productId: productId,
			message: 'Product added to searchHistory successfully',
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

// cart by using aggregation
const getSearchHistory = async (req, res) => {
	try {
		const userIdFromFrontend = req.user._id // Replace with the actual user ID from the frontend

		User.aggregate([
			{ $match: { _id: userIdFromFrontend } },
			{
				$unwind: '$searchHistory',
			},
			{
				$lookup: {
					from: 'products', // The name of the Product model collection in MongoDB
					localField: 'searchHistory',
					foreignField: '_id',
					as: 'searchHistoryDetails',
				},
			},
			{
				$unwind: '$searchHistory',
			},

			{
				$project: {
					_id: '$searchHistoryDetails._id',
					productID: '$searchHistoryDetails.productID',
					productName: '$searchHistoryDetails.productName',
				},
			},
		])
			.exec()
			.then((result) => {
				res.json({ searchHistory: result })
			})
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Internal Server Error' })
	}
}

const deleteSearchHistory = async (req, res) => {
	try {
		const user = req.user
		const { productID } = req.body
		const prod = await Product.findOne({ productID: productID })
		const productId = prod._id

		User.findOneAndUpdate(
			{ _id: user._id },
			{
				$pull: { searchHistory: productId },
			},
			{
				new: true,
			}
		).then((po) => {
			let searchHistory = po.searchHistory
			res.json({
				message: 'Successfully removed from SearchHistory',
				searchHistory: searchHistory,
			})
		})
	} catch (error) {
		console.log(error)
		res.status(500).json({ message: 'Something went wrong' })
	}
}

module.exports = {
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
	unSaveBlogs,
	isBlogSaved,
	getSavedBlogs,
}
