const mongoose = require('mongoose')
const { init } = require('./user')

const blogSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true,
		unique: true,
	},
	author: {
		type: String,
		default: 'Admin',
	},
	content: {
		type: String,
		required: true,
	},
	banner: {
		type: String,
		required: false,
	},
	date: {
		type: Date,
		default: Date.now,
		required: false,
	},
	category: [
		{
			type: String,
			required: true,
		},
	],
	keywords: {
		type: String,
		required: true,
	},
	comments: [
		{
			commenter: {
				type: String,
				// ref: 'User',
			},
			comment: {
				type: String,
			},
			blogPost: {
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Blog',
			},
			date: {
				type: Date,
				default: Date.now,
			},
		},
	],
	tag: {
		type: String,
	},
	banner: {
		type: String,
	},
	ingredients: [
		{
			type: String,
		},
	],
	views: {
		type: Number,
		default: 0,
	},
})

const Blog = mongoose.model('Blog', blogSchema)
module.exports = Blog
