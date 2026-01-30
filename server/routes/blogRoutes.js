const express = require('express')
const router = express.Router()
const authenticateUser = require('../middleware/authenticateUser')
const {
	createBlog,
	getAllBlogs,
	getBlog,
	deleteBlog,
	updateBlog,
	addComment,
	removeComment,
	updateComment,
	get3Blogs,
	get1Blogs,
	mailchimpNewsletterSubscription,
} = require('./controllers/Blog/blogController')
const Blogs = require('../models/blog')

//Routes for Blogs
router.post('/api/blogs/createBlog', authenticateUser(['admin']), createBlog)
router.get('/api/blogs/getBlog/:BlogId', getBlog)
router.get('/api/blogs/getAllBlogs', getAllBlogs)
router.get('/api/blogs/getRecentBlogs', get3Blogs)
router.get('/api/blogs/getRecent', get1Blogs)
router.delete(
	'/api/blogs/deleteBlog/:BlogId',
	authenticateUser(['admin']),
	deleteBlog
)
router.put(
	'/api/blogs/updateBlog/:BlogId',
	authenticateUser(['admin']),
	updateBlog
)

//Routes for Comments of Blog
router.post(
	'/api/blogs/addComment/:blogId',
	authenticateUser(['customer', 'admin']),
	addComment
)

router.delete(
	'/api/blogs/removeComment/:BlogId/:CommentId',
	authenticateUser(['admin']),
	removeComment
)
router.put('/api/blogs/updateComment/:BlogId/:CommentId', updateComment)

//Get Blogs by Ingredients
router.get('/api/blogsbyingredient/:ing', async (req, res) => {
	const ing = req.params.ing
	const blogs = await Blogs.find({ ingredients: ing })
	res.json({ message: 'Blogs Fetched Successfully!', blogs })
})

router.post('/api/mailchimpSubscription', mailchimpNewsletterSubscription)

module.exports = router
