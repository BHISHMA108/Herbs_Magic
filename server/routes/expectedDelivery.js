const express = require("express")
const router = express.Router();
const getDeliveryDaysByPincode = require("./getDeliveryDaysByPincode")
router.post("/api/ExpectedDelivery", async(req, res) => {
    const {pincode} = req.body
    const expectedDeliveryDate = await getDeliveryDaysByPincode(pincode);
    res.json({ exp:expectedDeliveryDate });
});
module.exports = router;