const Product = require("../../../models/product");
const Review = require("../../../models/review");
const User = require("../../../models/user");
const mongoose = require("mongoose");

// --- Helper Functions (Keep as they are) ---
const calculateNewAverage = (oldAvg, oldCount, newRating) => {
  if (oldCount < 0) return newRating;
  if (newRating === null || newRating === undefined) return oldAvg;
  const numericOldAvg = Number(oldAvg) || 0;
  const numericOldCount = Number(oldCount) || 0;
  const numericNewRating = Number(newRating);

  if (numericOldCount === 0) {
    return numericNewRating;
  }

  const newCount = numericOldCount + 1;
  const newAvg =
    (numericOldAvg * numericOldCount + numericNewRating) / newCount;
  return Math.round(newAvg * 10) / 10;
};
const logCoinsClaimedToExcel = async (
  email,
  username,
  coinType,
  amount,
  reason
) => {
  console.log(
    `LOG_COINS: User ${username} (${email}) claimed ${amount} ${coinType} for ${reason}`
  );
};
const logProductReviews = async (
  productId,
  reviewText,
  stars,
  username,
  email
) => {
  console.log(
    `LOG_REVIEW: Review added for product ${productId} by ${username} (${email}). Rating: ${stars}, Review: ${reviewText.substring(
      0,
      50
    )}...`
  );
};
// --- End Helper Functions ---

/**
 * @description Add a review for a specific product. Finds/Creates container based on product_id.
 * @route POST /api/addReview  <- Corrected route from comments
 * @access Private (requires authentication)
 */
const addReview = async (req, res) => {
  // --- Read inputs ---
  const { headline, review, image, stars, user_name, product_id } = req.body;

  // 1. Authentication Check
  if (!req.user || !req.user._id) {
    console.warn("addReview: User not authenticated.");
    return res.status(401).json({ error: "User not authenticated." });
  }
  const userId = req.user._id;

  // 2. Input Validation
  if (
    !product_id ||
    !review ||
    !headline ||
    !user_name ||
    stars === undefined ||
    stars === null
  ) {
    return res.status(400).json({
      error:
        "Missing required review fields (product_id, review, headline, user_name, stars).",
    });
  }
  if (!mongoose.Types.ObjectId.isValid(product_id)) {
    return res.status(400).json({ error: "Invalid Product ID provided." });
  }
  if (typeof user_name !== "string" || user_name.trim().length === 0) {
    return res.status(400).json({ error: "User name cannot be empty." });
  }
  if (typeof stars !== "number" || stars < 0 || stars > 5) {
    return res
      .status(400)
      .json({ error: "Invalid rating value. Must be between 0 and 5." });
  }

  try {
    let addedReviewData = null;
    let finalUserForLogging = {
      username: req.user.username || "N/A",
      email: req.user.email || "N/A",
    };
    let productNameForLogging = product_id;

    // 3. Find the associated Product
    const product = await Product.findById(product_id); // REMOVED .session(session)
    if (!product) {
      console.error(`addReview: Product with ID ${product_id} not found.`);
      // Stop execution if product not found
      return res.status(404).json({ error: "Product not found." });
      // throw new Error("Product not found"); // Replaced throw with return
    }
    productNameForLogging = product.name || product_id;

    // 4. Create the review sub-document object
    const reviewToAdd = {
      _id: new mongoose.Types.ObjectId(),
      user_id: userId,
      user_name: user_name.trim(),
      review: review,
      stars: stars,
      headline: headline,
      image: Array.isArray(image) ? image : [],
      user_phone: req.user.phone || "",
      createdAt: new Date(),
    };
    addedReviewData = reviewToAdd; // Store for response/logging
    console.log(
      "addReview: Preparing review with user_name:",
      reviewToAdd.user_name
    );

    // 5. Find the Review container OR create it if missing
    const updatedReviewDoc = await Review.findOneAndUpdate(
      { product: product_id },
      {
        $push: { reviews: { $each: [reviewToAdd], $sort: { createdAt: -1 } } },
        $setOnInsert: { product: product_id, productName: product.name },
      },
      {
        new: true,
        upsert: true,
        // session: session // REMOVED
      }
    );

    // Check if update/upsert failed (less likely without transactions, but good practice)
    if (!updatedReviewDoc) {
      console.error(
        `addReview: Failed to find or create Review container for product ${product_id}.`
      );
      // Stop execution if review container update failed
      return res.status(500).json({ error: "Failed to save review data." });
      // throw new Error("Failed to update review container."); // Replaced throw with return
    }
    console.log(
      `addReview: Review added/updated for product ${product_id}. Container now has ${updatedReviewDoc.reviews.length} reviews.`
    );

    // 6. Update Product review statistics (Best effort - if this fails, review is already added)
    try {
      const currentAvg = product.review?.averageReview || 0;
      const currentCount = product.review?.numberOfReviews || 0;
      const newAvg = calculateNewAverage(currentAvg, currentCount, stars);
      const newCount = currentCount + 1;

      product.review = { averageReview: newAvg, numberOfReviews: newCount };
      await product.save(/* { session: session } REMOVED */); // Save product updates
      console.log(
        `addReview: Updated product ${product_id} stats - Avg: ${newAvg}, Count: ${newCount}`
      );
    } catch (productSaveError) {
      console.error(
        `addReview: Failed to update product stats for ${product_id} after adding review:`,
        productSaveError
      );
      // Continue execution, as review was added successfully
    }

    // 7. Award coins to user (Best effort - if this fails, review is already added)
    try {
      const user = await User.findById(userId).populate("coins"); // REMOVED .session(session)
      if (user && user.coins) {
        user.coins.silver_coins = (user.coins.silver_coins || 0) + 100;
        await user.coins.save(/* { session: session } REMOVED */);
        console.log(
          `addReview: Awarded 100 silver coins to user ${
            user.username || userId
          }`
        );
        finalUserForLogging = {
          username: user.username || "N/A",
          email: user.email || "N/A",
        };

        // Log coins AFTER successful save
        await logCoinsClaimedToExcel(
          finalUserForLogging.email,
          finalUserForLogging.username,
          "Silver Coins",
          100,
          `Review Added to Product: ${productNameForLogging}`
        );
      } else {
        console.warn(
          `addReview: Could not find user or user.coins object for user ID ${userId} to award coins.`
        );
      }
    } catch (coinError) {
      console.error(
        `addReview: Failed to award coins to user ${userId} after adding review:`,
        coinError
      );
      // Continue execution, as review was added successfully
    }

    // 8. Perform Logging (Log review regardless of subsequent errors like stats/coins)
    if (finalUserForLogging && addedReviewData) {
      // Log review was added
      await logProductReviews(
        product_id,
        addedReviewData.review,
        addedReviewData.stars,
        finalUserForLogging.username, // Use potentially updated username
        finalUserForLogging.email
      );
    }

    // 9. Send success response
    res.status(201).json({
      message: "Review added successfully.", // Note: Stats/Coins might have failed silently
      review: addedReviewData,
    });
  } catch (error) {
    console.error("Error in addReview:", error); // Log the full error
    // More specific error handling is now done inline with returns

    // Handle remaining potential errors (e.g., unexpected errors during find/update)
    if (error.name === "ValidationError") {
      // Handle Mongoose validation errors specifically
      res.status(400).json({ error: error.message });
    } else if (!res.headersSent) {
      // Avoid sending response twice if already handled
      res
        .status(500)
        .json({ error: "An error occurred while adding the review." });
    }
  } finally {
  }
};

// --- getReviewsByProduct function remains unchanged ---
const getReviewsByProduct = async (req, res) => {
  const { productId } = req.params;

  // 1. Validate productId
  if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).json({ message: "Invalid Product ID provided." });
  }

  try {
    // 2. Find the Review container document using the 'product' field
    const reviewDoc = await Review.findOne({ product: productId }).select({
      reviews: 1,
      _id: 0,
    });

    // 3. Check if the document or reviews exist
    if (!reviewDoc || !reviewDoc.reviews || reviewDoc.reviews.length === 0) {
      return res.status(200).json([]); // Return empty array if no reviews
    }

    // --- Process reviews to exclude nested 'image' field ---
    const reviewsWithoutImages = reviewDoc.reviews.map((review) => {
      const reviewObj = review.toObject ? review.toObject() : { ...review };
      // delete reviewObj.image;
      return reviewObj;
    });

    // 4. Sort the processed reviews by their own createdAt timestamp (newest first)
    const sortedReviews = reviewsWithoutImages.sort(
      (a, b) =>
        (new Date(b.createdAt)?.getTime() || 0) -
        (new Date(a.createdAt)?.getTime() || 0)
    );

    // 5. Send the processed and sorted reviews array
    res.status(200).json(sortedReviews);
  } catch (err) {
    console.error(
      `Database error fetching reviews for product ${productId}:`,
      err
    );
    res
      .status(500)
      .json({ message: "Internal server error while fetching reviews." });
  }
};

module.exports = {
  addReview,
  getReviewsByProduct,
};
