const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const productSchema = new mongoose.Schema({
  count: {
    type: Schema.Types.ObjectId,
    ref: "InventoryCount",
    required: true,
  },
  image: [
    {
      type: Schema.Types.ObjectId,
      ref: "Image",
      required: true,
    },
  ],
  productID: {
    type: String,
    required: true,
  },
  productName: {
    type: String,
    required: true,
  },
  productType: {
    type: Schema.Types.ObjectId,
    ref: "ProductType",
    required: true,
  },
  productDomain: {
    type: Schema.Types.ObjectId,
    ref: "ProductDomain",
    required: true,
  },
  mrpPrice: {
    type: Number,
    required: true,
  },
  offerPrice: {
    // Offer Price
    type: Number,
  },
  sellingPrice: {
    type: Number,
  },
  gst: {
    type: Number,
    required: true,
  },
  gstCode: {
    type: String,
    required: true,
  },
  skinType: {
    type: String,
    required: true,
  },
  productBenefits: {
    type: String,
  },
  materialTypeFree: [
    {
      type: String,
      required: true,
    },
  ],
  specialIngredients: [
    {
      id: Number,
      ingredient: String,
      desc: String,
    },
  ],
  description: {
    type: String,
    required: true,
  },
  directions: {
    type: String,
  },
  genderTarget: {
    type: String,
    required: true,
  },
  customerAgeGroup: {
    type: String,
  },
  recommendedUses: {
    type: String,
  },
  specialFeatures: {
    type: String,
  },
  approvedBy: {
    type: String,
  },
  recyclable: {
    type: Boolean,
    default: false,
  },
  status: {
    type: Boolean,
    default: false,
  },
  trendingNow: {
    type: Boolean,
    default: false,
  },
  newArrival: {
    type: Boolean,
    default: true,
  },
  bestSeller: {
    type: Boolean,
    default: false,
  },
  review: {
    reviews: {
      type: Schema.Types.ObjectId,
      ref: "Review",
      // required: true,
    },
    numberOfReviews: {
      type: Number,
      default: 0,
      required: true,
    },
    averageReview: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  productIngredients: [
    {
      type: String,
    },
  ],
  reviews: {
    type: Schema.Types.ObjectId,
    ref: "Review",
    required: false,
  },
  featuredItem: {
    type: Boolean,
    default: false,
  },
  ingredients: [
    {
      type: String,
    },
  ],
  category: [
    {
      type: String,
      required: false,
    },
  ],
  keywords: {
    type: String,
    required: false,
  },

  cartlog: {
    type: Number,
    default: 0,
  },
  wishlistlog: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
  searchedlog: {
    type: Number,
    default: 0,
  },
  orders: {
    type: Number,
    default: 0,
  },
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
