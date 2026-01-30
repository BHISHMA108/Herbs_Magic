const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authmiddleware");

// Dummy wishlist data (this should be replaced with a database in production)
let wishlist = [];

// 📌 Add to Wishlist
router.post("/", protect, (req, res) => {
    const { productID } = req.body;
    if (!productID) {
        return res.status(400).json({ message: "Product ID is required" });
    }
    if (!wishlist.includes(productID)) {
        wishlist.push(productID);
    }
    res.status(200).json({ message: "Added to wishlist", wishlist });
});

// 📌 Get Wishlist
router.get("/", protect, (req, res) => {
    res.status(200).json({ wishlist });
});

// 📌 Remove from Wishlist
router.delete("/", protect, (req, res) => {
    const { productID } = req.body;
    wishlist = wishlist.filter((id) => id !== productID);
    res.status(200).json({ message: "Removed from wishlist", wishlist });
});

module.exports = router;
