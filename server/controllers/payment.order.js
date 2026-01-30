const User = require("../models/user");
const Razorpay = require("razorpay");
const {
  createOrderFunction,
  createRazorpayOrder,
  createSaleAndOrder,
  generateOrderId,
} = require("../helpers/orderHelpers");
const { incrementAppliedCount } = require("./analyticsController");
const Offer = require("../models/offers");
const createOrder = async (req, res) => {
  const usr = await req.user;
  const { cart, address, COD, coupon, couponText } = await req.body;
  const couponDiscount = 0;
  let price = 0;
  let taxes = 0;
  let finalPrice = 0;
  try {
    const order = await createOrderFunction(
      COD,
      cart,
      address,
      coupon,
      couponDiscount,
      price,
      taxes
    );
    const delChargesAfterDelChar =
      (await Number(order.finalPrice)) +
      (await Number(finalPrice > 800 ? 0 : 80));

    let foundOffer = null;
    if (couponText) {
      foundOffer = await Offer.findOne({ couponID: couponText });
      if (!foundOffer) {
        console.warn(
          `Coupon text "${couponText}" provided, but no matching offer found in DB.`
        );
      }
    }

    // --- Increment Applied Count (only if a valid offer was found) ---
    if (foundOffer) {
      try {
        await incrementAppliedCount(foundOffer._id);
      } catch (incrementError) {
        console.error(
          `Error incrementing applied count for offer ${foundOffer._id}:`,
          incrementError
        );
      }
    } else {
      console.log("No valid coupon applied, applied count not incremented.");
    }

    if (COD) {
      await createSaleAndOrder(
        order.orderId,
        usr,
        order.cart,
        address,
        order.couponId,
        order.couponDiscount,
        order.price,
        order.taxes,
        delChargesAfterDelChar,
        order.finalPrice,
        COD
      );
      await User.findOneAndUpdate({ _id: usr._id }, { $set: { cart: [] } });
      res.json({ message: "Order Created successfully" });
    } else {
      const rzpOrder = await createRazorpayOrder(
        order.orderId,
        coupon || order.finalPrice,
        delChargesAfterDelChar
      );
      const sale = await createSaleAndOrder(
        order.orderId,
        usr,
        order.cart,
        address,
        order.couponId,
        order.couponDiscount,
        order.price,
        order.taxes,
        delChargesAfterDelChar,
        coupon || order.finalPrice,
        COD
      );
      // await User.findOneAndUpdate({ _id: usr._id }, { $set: { cart: [] } });
      res.status(200).json({
        message: "Order Created.",
        order: rzpOrder,
        orderId: order.orderId,
        createdSale: sale,
      });
    }
  } catch (error) {
    console.log(error);
    res.json({ error: error.message || "Error occurred while placing Order" });
  }
};
module.exports = createOrder;