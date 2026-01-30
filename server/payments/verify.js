const env = require("dotenv");
const getDeliveryDate = require("../routes/getDeliveryDaysByPincode")
env.config();
const Sale = require("../models/sales")
const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authenticateUser");
const secret = process.env.RZP_SECRET_KEY;
const crypto = require("crypto");
const createdOrder = require("../models/createdOrder");
const User = require('../models/user')
const logOdersToExcel = require("../routes/controllers/User/logsController/logOdersToExcel");
const fs = require('fs').promises;
const axios = require("axios");
const Product = require("../models/product");
const { incrementSuccessfulPurchaseCount } = require("../controllers/analyticsController");
const Offer = require("../models/offers");
const logProductPurchase = require("../../server/routes/controllers/User/logsController/logProductPurchase");
const logCouponApplied = require("../../server/routes/controllers/User/logsController/logCouponApplied");
const { log } = require("console");

function generateSignature(orderId, paymentId) {
    const hmac = crypto.createHmac("sha256", secret);
    hmac.update(orderId + "|" + paymentId);
    return hmac.digest("hex");
}

router.post("/api/verify", authenticateUser(['customer', 'admin']), async (req, res) => {
    const { orderId, resp, sale, couponText } = req.body

    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = resp;
    const generated_signature = generateSignature(razorpay_order_id, razorpay_payment_id);
    if (generated_signature === razorpay_signature) {
        const postVerify = await postVerifyOrderCreation(req, orderId, resp, req.user, sale, razorpay_order_id)

        logProductPurchase(orderId , sale , razorpay_order_id , razorpay_signature, razorpay_payment_id);

         let foundOffer = null;
         if (couponText) {
           foundOffer = await Offer.findOne({ couponID: couponText });
           console.log("Found offer:", foundOffer);
           logCouponApplied(sale.customerId, couponText, sale.couponDiscount, sale.finalTotalPrice, orderId, sale.orderDetails[0]);
           if (!foundOffer) {
             console.warn(
               `Coupon text "${couponText}" provided, but no matching offer found in DB.`
             );
           }
         }

         // --- Increment Applied Count (only if a valid offer was found) ---
         if (foundOffer) {
           try {
             await incrementSuccessfulPurchaseCount(foundOffer._id);
           } catch (incrementError) {
             console.error(
               `Error incrementing applied count for offer ${foundOffer._id}:`,
               incrementError
             );
           }
         } else {
           console.log(
             "No valid coupon applied, applied count not incremented."
           );
         }
        // await User.findOneAndUpdate({ _id: usr._id }, { $set: { cart: [] } });
        res.json({ message: "Order Created successfully" });
    } else {
        res.json({ error: "Payment verification Failed" });
    }
});


const postVerifyOrderCreation = async (req, orderId, resp, usr, sale, razorpay_order_id) => {
    try {
        const ord = await createdOrder.findOne({ orderId: orderId });

        const delivDate = await getDeliveryDate(ord.address.Pincode);
        const orders = [ord.cart];
        const allOrders = ord.cart;
        let item = "";

        for (const element of allOrders) {
            const product = await Product.findById({ _id: element.product });

            item += product.productName + ", ";
        }

       
      

        const order = new Sale({
            orderId: orderId,
            deliveryId: "Unavailable",
            customerId: usr._id,
            paymentId: resp.razorpay_payment_id,
            paymentMode: "Online",
            paymentAgent: "Razorpay",
            orderStatus: "Created",
            deliveryDate: delivDate,
            deliveryAddress: ord.address,
            orderDetails: orders,
            deliveryCharges: ord.deliveryCharges,
            totalPrice: ord.price,
            couponId: ord.couponId,
            couponDiscount: ord.couponDiscount,
            taxes: ord.taxes,
            creditPoints: Math.floor(ord.price / 100),
            finalTotalPrice: ord.finalPrice,
            COD: ord.COD
        });
        order.save().then(sle => {




            // User.findOneAndUpdate({ customerId: req.user._id }, {});
            User.findOneAndUpdate({ _id: usr._id }, {
                $push: { orders: sle._id },
                $set: { cart: [] }

            }, { new: true }).then(su => {

                const fetchPaymentDetailsAndLogData = async () => {

                    let keyId = process.env.RZP_KEY_ID;
                    let keySecret = process.env.RZP_SECRET_KEY;
                    let credentials = `${keyId}:${keySecret}`;

                    const base64Credentials = Buffer.from(credentials).toString('base64');
                    const url = `https://api.razorpay.com/v1/orders/${razorpay_order_id}/payments`;
                    // Make the Axios request
                    try {
                        const response = await axios.get(url, {
                            headers: {
                                'Authorization': `Basic ${base64Credentials}`
                            }
                        });
                        const paymentData = response.data.items[0];

                        try {
                            const currentUser = await User.findOne({ _id: usr._id });

                            logOdersToExcel(currentUser.email, currentUser.username, currentUser.gender, sle._id, paymentData.amount, paymentData.method, paymentData.bank, paymentData.vpa, ord.address.Pincode,item);
                        } catch (e) {
                            console.log("error logging order to excel", e);
                        }



                    } catch (error) {
                        if (error.response) {
                            // The request was made and the server responded with a status code
                            console.error('Error:', error.response.data);
                        } else if (error.request) {
                            // The request was made but no response was received
                            console.error('Error: No response received');
                        } else {
                            // Something happened in setting up the request that triggered an Error
                            console.error('Error:', error.message);
                        }
                    }
                }
                fetchPaymentDetailsAndLogData();


                return su
            }).catch(er => {
                console.log(er)
                return "Error occoured while placing Order"
            })
        });
    } catch (error) {
        return "Error Creating order";
    }
};







module.exports = router;