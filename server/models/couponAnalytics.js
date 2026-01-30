// --- START OF FILE models/couponAnalytics.js ---
const mongoose = require("mongoose");

const couponAnalyticsSchema = new mongoose.Schema(
  {
    offer: {
      // Reference to the original Offer document
      type: mongoose.Schema.Types.ObjectId,
      ref: "Offer",
      required: true,
      unique: true, // Ensure only one analytics doc per offer
    },
    couponsAppliedCount: {
      // Total times the coupon was attempted to be applied
      type: Number,
      default: 0,
      required: true,
    },
    couponsInSuccessfulPurchasesCount: {
      // Times the coupon was used in a completed order
      type: Number,
      default: 0,
      required: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt timestamps
  }
);

// Add an index on the offer field for faster lookups
couponAnalyticsSchema.index({ offer: 1 });

const CouponAnalytics = mongoose.model(
  "CouponAnalytics",
  couponAnalyticsSchema
);

module.exports = CouponAnalytics;
// --- END OF FILE models/couponAnalytics.js ---
