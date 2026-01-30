const express = require("express")
const router = express.Router()
const authenticateUser = require("../middleware/authenticateUser")

const order = require("../controllers/payment.order")

router.post("/api/orders", authenticateUser(['customer', 'admin']), order);

module.exports = router