// routes/registration.js

const express = require("express");
const router = express.Router();
const controller = require("../controllers/registrationController.js");

router.post("/register-user", controller.registerUser);  
router.post("/register", controller.register);           
router.get("/records", controller.fetchrecords);
router.post("/create-order", controller.createorder);

module.exports = router;
