const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authenticateUser");
const updatedReviewAdd = require("./controllers/fun/updatedReviewAdd");
const Review = require("../models/review");

// Controller
const {
  createNewProduct,
  getAllProducts,
  getTrendingProducts,
  getBestSellers,
  getBestSellersAll,
  getNewArrivals,
  getNewArrivalsAll,
  getProductsCategoryWise,
  exploreProductsAll,
  AllProductsAdmin,
  getProductById,
  updateProduct,
  deleteProduct,
  productNames,
  featuredItems,
  addFeaturedItem,
  removeFeaturedItem,
  getProductByIngredient,
  category,
} = require("./controllers/Product/productController");
const {
  addReview,
  getReviewsByProduct,
} = require("./controllers/Product/reviewController");
const Product = require("../models/product");
const getReviewsByUserId = require("./controllers/reviewByUserId");

// Create a new product
router.post("/api/products", authenticateUser(["admin"]), createNewProduct);

// Get All Products
router.get("/api/allProducts", getAllProducts);

// Get Trending Products
router.get("/api/trendingProducts", getTrendingProducts);

router.get("/api/bestSellers", getBestSellers);

// Best sellers all
router.get("/api/bestSellersAll", getBestSellersAll);

// Get NewArrivals
router.get("/api/newArrivals", getNewArrivals);

// New Arrivals all
router.get("/api/newArrivalsAll", getNewArrivalsAll);

// Category Wise all
router.get("/api/category/:categoryName", getProductsCategoryWise);

// Explore products all
router.get("/api/exploreProducts", exploreProductsAll);

router.get("/api/admin/allProducts", AllProductsAdmin);

// Get a product by ID
router.get("/api/products/:productID", getProductById);

// Update a product
router.put("/api/product", authenticateUser(["admin"]), updateProduct);

router.delete(
  "/api/product",
  authenticateUser(["customer", "admin"]),
  deleteProduct
);

router.post(
  "/api/addReview",
  authenticateUser(["customer", "admin"]),
  addReview
);

router.get("/api/reviews/product/:productId", getReviewsByProduct);

router.get("/api/productNames/", productNames);

router.get("/api/featuredItem", featuredItems);

router.post(
  "/api/addFeaturedItem",
  authenticateUser(["admin"]),
  addFeaturedItem
);

router.post(
  "/api/removeFeaturedItem",
  authenticateUser(["admin"]),
  removeFeaturedItem
);

router.get("/api/productbyingredient/:ing", getProductByIngredient);

router.post("/api/reviewsbyuserid/", getReviewsByUserId);

router.put("/api/addAdminProductReview/", async (req, res) => {
  try {
    const productName = req.body.productName;
    const newReviews = req.body.reviews;
    const pro = await Product.find({ productName });
    const pr = pro[0];
    // const updated = await Review.findById(pr.reviews);
    // console.log(updated);
    newReviews.map(async (rev) => {
      const upd = updatedReviewAdd(
        pr.review.averageReview,
        pr.review.numberOfReviews,
        rev.stars
      );
      pr.review.numberOfReviews += 1;
      try {
        // const user_name = rev.user_name
        const reviewToAdd = {
          // user_id: req.user._id,
          user_name: rev.user_name,
          review: rev.review,
          stars: rev.stars,
          headline: rev.headline,
          // image: image
        };
        const updatedReview = await Review.findByIdAndUpdate(pr.reviews, {
          $push: { reviews: reviewToAdd },
        }).then(
          Product.findByIdAndUpdate(pr._id, {
            review: {
              averageReview: upd,
              numberOfReviews: pr.review.numberOfReviews,
            },
          })
        );
        console.log(updatedReview);
      } catch (err) {
        console.error(err);
      }
    });
    res.status(200).json({ message: "Reviews Added Successfully!" });
  } catch (err) {
    console.error(err);
  }
});

router.get("/api/productNamesAll/", async (req, res) => {
  try {
    var pr = [];
    const products = await Product.find({});
    products.forEach((item, index) => {
      pr.push(item.productName);
    });
    // console.log(ing);
    res.json({ products: pr });
  } catch (err) {
    console.error(err);
  }
});

module.exports = router;
