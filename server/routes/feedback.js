const express = require("express");
const router = express.Router();
const Feedback = require('../models/feedback')
const authenticateUser = require("../middleware/authenticateUser")
const { createFeedback, getFeedback, editFeedback, deleteFeedback, ContactUs } = require('./controllers/Feedback/feedbackController');

router.post("/api/feedback", authenticateUser(['customer', 'admin']), createFeedback);
router.get("/api/feedback", authenticateUser(['customer', 'admin']), getFeedback);
router.put("/api/feedback", authenticateUser(['customer', 'admin']), editFeedback);


module.exports = router;