const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const singleReviewSchema = new Schema(
  {
    user_id: {
      // ID of the logged-in user who submitted
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true, // Should know which authenticated user wrote it
    },
    user_name: {
      // Name provided in the form (mandatory)
      type: String,
      required: true,
    },
    user_phone: {
      type: String,
    },
    stars: {
      // Rating (mandatory)
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },
    headline: {
      // Headline (mandatory)
      type: String,
      required: true,
    },
    review: {
      // Review text (mandatory)
      type: String,
      required: true,
    },
    image: [
      {
        // Images (can be empty array)
        type: String,
      },
    ],
    createdAt: {
      // Add timestamp for sorting individual reviews
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

// Schema for the Review container document
const reviewContainerSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product", // Link to your Product model
      required: true,
      unique: true, // Ensure only one review container per product
      index: true, // Improves query performance on this field
    },

    productName: {
      type: String,
    },
    reviews: [singleReviewSchema], // Array of individual reviews
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewContainerSchema);
module.exports = Review;
