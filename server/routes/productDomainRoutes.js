// productDomainRoutes.js
const express = require('express');
const router = express.Router();
const ProductDomain = require('../models/productDomain');
const authenticateUser = require("../middleware/authenticateUser")
// Controller
const { createProductDomain, getAllProductDomains, updateProductDomain } = require("./controllers/ProductDomain/productDomainController");

// Create a new product domain
router.post('/api/productDomain', authenticateUser(['admin']), createProductDomain);

// Get all product domains
router.get('/api/productDomain', getAllProductDomains);

// Update a product domain
router.put('/api/productDomain', authenticateUser(['admin']), updateProductDomain);

module.exports = router;