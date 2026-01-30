const express = require('express');
const router = express.Router();
const InventoryCount = require('../models/inventoryCount');
const inventoryDetails = require("../models/inventoryDetails")
const Product = require('../models/product');
const authenticateUser = require("../middleware/authenticateUser")

// Controller
const { StockIn, StockOut } = require("./controllers/InventoryOperations/inventoryOpsController");


// Stock In API
router.post('/api/stockIn', authenticateUser(['admin']), StockIn);

// Stock Out API
router.post('/api/stockOut', authenticateUser(['admin']), StockOut);


module.exports = router;