// --- START OF FILE controllers/analyticsController.js ---
const CouponAnalytics = require("../models/couponAnalytics");
const Offer = require("../models/offers"); 
const mongoose = require("mongoose");

// --- Internal Helper Functions (Not exposed as routes) ---

/**
 * Increments the applied count for a given offer ID.
 * Creates the analytics document if it doesn't exist.
 * @param {string | mongoose.Types.ObjectId} offerId - The ID of the offer.
 */
const incrementAppliedCount = async (offerId) => {
  if (!offerId) {
    console.error("incrementAppliedCount: offerId is required.");
    return;
  }
  try {
    await CouponAnalytics.findOneAndUpdate(
      { offer: offerId }, // Find by offer ID
      { $inc: { couponsAppliedCount: 1 } }, // Increment the count
      {
        upsert: true, // Create the document if it doesn't exist
        new: true, // Return the updated document (optional)
        setDefaultsOnInsert: true, // Apply default values if creating
      }
    );
    // console.log(`Incremented applied count for offer ${offerId}`);
  } catch (error) {
    console.error(
      `Error incrementing applied count for offer ${offerId}:`,
      error
    );
    // Depending on your logging/error strategy, you might want to throw
    // or handle this more robustly.
  }
};

/**
 * Increments the successful purchase count for a given offer ID.
 * Creates the analytics document if it doesn't exist.
 * @param {string | mongoose.Types.ObjectId} offerId - The ID of the offer.
 */
const incrementSuccessfulPurchaseCount = async (offerId) => {
  if (!offerId) {
    console.error("incrementSuccessfulPurchaseCount: offerId is required.");
    return;
  }
  try {
    await CouponAnalytics.findOneAndUpdate(
      { offer: offerId }, // Find by offer ID
      { $inc: { couponsInSuccessfulPurchasesCount: 1 } }, // Increment the count
      {
        upsert: true, // Create the document if it doesn't exist
        new: true, // Return the updated document (optional)
        setDefaultsOnInsert: true, // Apply default values if creating
      }
    );
    // console.log(`Incremented successful purchase count for offer ${offerId}`);
  } catch (error) {
    console.error(
      `Error incrementing successful purchase count for offer ${offerId}:`,
      error
    );
    // Handle error appropriately
  }
};

// --- Route Handlers ---

/**
 * Get analytics for all coupons.
 * Populates offer details for context.
 */
const getAllCouponAnalytics = async (req, res, next) => {
  try {
    // Fetch all analytics, populate the 'offer' field to get coupon details
    const analytics = await CouponAnalytics.find({})
      .populate({
        path: "offer",
        select: "couponTitle couponID couponStatus", // Select only needed fields from Offer
      })
      .sort({ updatedAt: -1 }); // Optional: sort by most recently updated

    // Filter out analytics where the offer might have been deleted
    const validAnalytics = analytics.filter((analytic) => analytic.offer);

    res.status(200).json({
      success: true,
      count: validAnalytics.length,
      data: validAnalytics,
    });
  } catch (error) {
    console.error("Error fetching all coupon analytics:", error);
    next(error); // Pass error to your central error handler
  }
};

/**
 * Get analytics for a single coupon by its Offer ID.
 */
const getSingleCouponAnalytics = async (req, res, next) => {
  try {
    const offerId = req.params.offerId;

    if (!mongoose.Types.ObjectId.isValid(offerId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Offer ID format" });
    }

    // Find analytics for the specific offer, populate offer details
    // Use findOneAndUpdate with upsert=true to ensure an analytics doc exists
    // even if the coupon hasn't been used yet. Set defaults on insert.
    const analytics = await CouponAnalytics.findOneAndUpdate(
      { offer: offerId },
      { $setOnInsert: { offer: offerId } }, // Ensure offer field is set on insert
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
        populate: {
          path: "offer",
          select: "couponTitle couponID couponStatus",
        },
      }
    );

    // Check if the underlying offer still exists after population
    if (!analytics || !analytics.offer) {
      // If upsert happened but the original Offer was deleted,
      // or if the offerId itself is invalid and wasn't found in Offers
      // We might want to remove the orphaned analytics doc here (optional)
      // await CouponAnalytics.deleteOne({ offer: offerId });
      return res
        .status(404)
        .json({
          success: false,
          message: "Coupon Analytics or associated Offer not found",
        });
    }

    res.status(200).json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    console.error("Error fetching single coupon analytics:", error);
    next(error); // Pass error to your central error handler
  }
};

module.exports = {
  // Export helper functions ONLY IF needed elsewhere directly
  // It's usually better to call them from within other relevant controllers (like order/cart)
  incrementAppliedCount,
  incrementSuccessfulPurchaseCount,
  // Export route handlers
  getAllCouponAnalytics,
  getSingleCouponAnalytics,
};
// --- END OF FILE controllers/analyticsController.js ---