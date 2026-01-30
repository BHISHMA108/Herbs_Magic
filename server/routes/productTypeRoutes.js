const express = require('express');
const router = express.Router();
const authenticateUser = require("../middleware/authenticateUser")

// Controller
const { createNewProductType, getAllProductTypes, getProductTypeById, getAllProductFromType, updateProductType } = require('./controllers/ProductType/productTypeController');

// Create a new product type
router.post('/api/productType', authenticateUser(['admin']), createNewProductType );

// Get all product types
router.get('/api/productType', getAllProductTypes );

// GET request to retrieve a product type by id
router.get('/api/productType/:id', getProductTypeById );

// GET all products from particular product type
router.get('/api/productType/getProducts/:name', getAllProductFromType );

// Update a product type
router.put('/productType', authenticateUser(['admin']), updateProductType );

module.exports = router;