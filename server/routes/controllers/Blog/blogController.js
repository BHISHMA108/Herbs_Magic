const Blog = require("../../../models/blog");
const User = require("../../../models/user");
const ExcelJS = require("exceljs");
const logVisitToExcel = require("../User/logsController/logBlogVisit");
const fs = require("fs").promises;
const mailchimp = require("@mailchimp/mailchimp_marketing");
const logBlogComment = require("../User/logsController/logBlogComments")

const createBlog = async (req, res) => {
  try {
    const newBlog = await Blog.create({
      title: req.body.data.title,
      author: req.body.data.author,
      content: req.body.data.content,
      ingredients: req.body.data.ingredients,
      category: req.body.data.category,
      keywords: req.body.data.keywords,
      banner: req.body.banner,
      date: req.body.date,
    });
    res.status(201).json({
      message: "Blog Created Successfully",
      blogSaved: newBlog,
    });
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const allBlogs = await Blog.find().populate("comments.commenter");
    res.status(200).json({
      message: "All Blogs Got Successfully",
      allBlogs,
    });
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const get3Blogs = async (req, res) => {
  try {
    const allBlogs = await Blog.find().populate("comments.commenter");
    var recentBlogs;
    if (allBlogs.length > 3) {
      recentBlogs = allBlogs.slice(allBlogs.length - 3, allBlogs.length);
    } else {
      recentBlogs = allBlogs;
    }
    res.status(200).json(recentBlogs);
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const get1Blogs = async (req, res) => {
  try {
    const allBlogs = await Blog.find();
    var recentBlogs;
    if (allBlogs.length > 3) {
      recentBlogs = allBlogs.slice(allBlogs.length - 1, allBlogs.length);
    } else {
      recentBlogs = allBlogs;
    }
    res.status(200).json(recentBlogs);
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const getBlog = async (req, res) => {
  const { BlogId } = req.params;
  try {
    const gotBlog = await Blog.findByIdAndUpdate(
      BlogId,
      { $inc: { views: 1 } }, // Increment views field by 1
      { new: true } // To return the updated document
    ).populate("comments.commenter");
    //console.log(gotBlog.views)
    logVisitToExcel(BlogId);
    res.status(200).json({
      message: "Blog Got Successfully",
      blog: gotBlog,
    });
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const deleteBlog = async (req, res) => {
  const { BlogId } = req.params;
  try {
    await Blog.findByIdAndDelete(BlogId);
    res.status(200).json({ message: "Blog Deleted Successfully" });
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const updateBlog = async (req, res) => {
  const { BlogId } = req.params;
  try {
    const { title, author, content, category, banner, date, keywords } =
      req.body.productData;
    const updateBlog = {
      title,
      author,
      content,
      category,
      date,
      banner,
      keywords,
    };
    // console.log(BlogId, updateBlog);
    const updatedBlog = await Blog.findByIdAndUpdate(BlogId, updateBlog, {
      new: true,
    });
    res.status(200).json({
      message: "Blog Updated Successfully",
      updatedBlog,
    });
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({ error: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    // console.log(req.body);
    const userId = req.user._id;
    const { blogId } = req.params;
    const { comment } = req.body;

    const blogPost = await Blog.findById(blogId);
    const user = await User.findById(userId);

    if (!blogPost) {
      return res.status(404).json({ message: "Blog post not found" });
    }

    const newComment = {
      commenter: req.body.commenter.firstName, // User's ObjectId
      comment,
      blogPost: blogPost._id,
    };

    logBlogComment(blogPost._id, blogPost.title, userId, req.body.commenter, comment);

    // console.log(newComment);
    const updatedBlogPost = await Blog.findByIdAndUpdate(
      blogId,
      { $push: { comments: newComment } },
      { new: true }
    ).populate("comments.commenter", "firstName");
    // console.log(updatedBlogPost.comments);
    res.status(201).json({
      message: "Comment Added Successfully",
      updatedBlogPost,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "An error occurred while adding a comment",
    });
  }
};

const removeComment = async (req, res) => {
  try {
    const { CommentId, BlogId } = req.params;
    const blogPost = await Blog.findById(BlogId);

    if (!blogPost) {
      return res.status(404).json({ message: "Blog post not found" });
    }

    const updatedBlogPost = await Blog.findByIdAndUpdate(
      { _id: BlogId },
      { $pull: { comments: { _id: CommentId } } },
      { new: true }
    );
    res.status(200).json({ message: "Comment Removed Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "An error occurred while adding a comment",
    });
  }
};

const updateComment = async (req, res) => {
  try {
    const { CommentId, BlogId } = req.params;
    const blogPost = await Blog.findById(BlogId);
    const { comment } = req.body;

    if (!blogPost) {
      return res.status(404).json({ message: "Blog post not found" });
    }

    const updatedBlogPost = await Blog.findByIdAndUpdate(
      { _id: BlogId },
      { $set: { "comments.$[commentElement].comment": comment } },
      { arrayFilters: [{ "commentElement._id": CommentId }], new: true }
    );
    res.status(200).json({ message: "Comment Updated Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "An error occurred while adding a comment",
    });
  }
};

const mailchimpNewsletterSubscription = async (req, res) => {
  const API_KEY = process.env.MAILCHIMP_API_KEY;
  const API_SERVER = process.env.MAILCHIMP_API_SERVER;
  const listId = process.env.MAILCHIMP_AUDIENCE_ID;

  const email = req.body.emailAddress;

  // Basic validation for email
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({
      error: "Invalid Input",
      message: "A valid email address is required.",
    });
  }

  if (!API_KEY || !API_SERVER || !listId) {
    console.error("Mailchimp configuration missing. Check .env variables.");
    return res.status(500).json({
      error: "Server Configuration Error",
      message:
        "The newsletter service is not configured correctly. Please contact support.",
    });
  }

  try {
    mailchimp.setConfig({
      apiKey: API_KEY,
      server: API_SERVER,
    });

    const subscriberData = {
      email_address: email,
      status: "subscribed",
    };

    const response = await mailchimp.lists.addListMember(
      listId,
      subscriberData
    );

    // Successfully added
    return res.status(201).json({
      // 201 Created is more appropriate for new resource creation
      message: `Thank you for subscribing, ${email}! Please check your inbox to confirm your subscription if double opt-in is enabled.`,
      data: {
        // Optionally, return some non-sensitive data from the response
        id: response.id,
        status: response.status,
      },
    });
  } catch (error) {
    // Log the error for server-side debugging
    console.error(
      "Mailchimp Subscription Error for email:",
      email,
      error.message
    );
    // Detailed logging for Mailchimp API responses
    if (error.response && error.response.body) {
      console.error("Mailchimp API Response Status:", error.status); // HTTP status from Mailchimp
      console.error(
        "Mailchimp API Response Body:",
        JSON.stringify(error.response.body, null, 2)
      );
    } else if (error.status) {
      // Sometimes the error might just have a status and no detailed body (less common with mailchimp_marketing)
      console.error("Mailchimp API Error Status (no body):", error.status);
    } else {
      console.error("Non-API error details:", JSON.stringify(error, null, 2));
    }

    // Handle specific Mailchimp errors based on the error response
    if (error.response && error.response.body) {
      const mailchimpErrorBody = error.response.body;
      const mailchimpHttpStatus = error.status; // This is the HTTP status code from Mailchimp (e.g., 400)

      // Check for "Member Exists" error
      if (
        mailchimpHttpStatus === 400 &&
        mailchimpErrorBody.title === "Member Exists"
      ) {
        return res.status(409).json({
          // 409 Conflict is semantically better for "already exists"
          error: "Already Subscribed",
          message: `${email} is already subscribed to our newsletter.`,
        });
      }

      // Check for other common 400 errors like "Invalid Resource" (often for bad email format not caught by basic validation)
      if (
        mailchimpHttpStatus === 400 &&
        mailchimpErrorBody.title === "Invalid Resource"
      ) {
        return res.status(400).json({
          error: "Invalid Email Data",
          message:
            mailchimpErrorBody.detail ||
            "The email address provided appears to be invalid. Please check and try again.",
        });
      }

      // Generic handler for other errors from Mailchimp API
      return res.status(mailchimpHttpStatus || 500).json({
        // Use Mailchimp's status, or 500 as a fallback
        error: mailchimpErrorBody.title || "Mailchimp API Error",
        message:
          mailchimpErrorBody.detail ||
          "An error occurred while processing your subscription with our email provider.",
      });
    }

    // Fallback for network errors or other issues where error.response is not available
    return res.status(500).json({
      error: "Subscription Service Error",
      message:
        "Oops! We encountered a problem trying to subscribe you. This could be a network issue or an internal error. Please try again later.",
    });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  get3Blogs,
  get1Blogs,
  getBlog,
  deleteBlog,
  updateBlog,
  addComment,
  removeComment,
  updateComment,
  mailchimpNewsletterSubscription,
}
