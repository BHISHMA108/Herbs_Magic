const Razorpay = require("razorpay");
const getDeliveryDate = require("./getDeliveryDaysByPincode")
const createOrder = require("../models/createdOrder");
const Product = require("../models/product");
const Sale = require("../models/sales");
const User = require("../models/user");
const generateOrderId = async () => {
    const count = await createOrder.countDocuments({});
    return "OID" + (count + 1122);
};

const createRazorpayOrder = async (orderId, finalPrice, deliveryCharges) => {
    const instance = new Razorpay({ key_id: process.env.RZP_KEY_ID, key_secret: process.env.RZP_SECRET_KEY });
    const amount = await Math.floor((finalPrice) * 100);

    const options = {
        amount,
        currency: "INR",
        receipt: orderId,
    };

    return new Promise((resolve, reject) => {
        instance.orders.create(options, (err, order) => {
            if (err) {
                console.log(err);
                reject(new Error("Server Error, Unable to initiate Payment"));
            } else {
                resolve(order);
            }
        });
    });
};

const createSaleAndOrder = async (orderId, usr, cart, address, couponId, couponDiscount, price, taxes, deliveryCharges, finalPrice, COD) => {
    const delivDate = await getDeliveryDate(address.Pincode);
    const orders = [cart];
    const order = new Sale({
        orderId,
        deliveryId: "Unavailable",
        customerId: usr._id,
        paymentMode: COD ? "Cash On Delivery" : "Online Payment",
        paymentAgent: COD ? "Delivery Partner" : "Razorpay",
        orderStatus: "Created",
        deliveryDate: delivDate,
        deliveryAddress: address,
        orderDetails: orders,
        totalPrice: price,
        couponId,
        couponDiscount,
        taxes,
        deliveryCharges,
        creditPoints: Math.floor(price / 100),
        finalTotalPrice: finalPrice,
        COD
    });
    // const savedOrder = await order.save();
    const savedOrder = order;
    // await User.findOneAndUpdate({ _id: usr._id }, { $push: { orders: savedOrder._id } }, { new: true });
    return savedOrder;
};

const createOrderFunction = async (COD, cart, address, couponId, couponDiscount, price, taxes, deliveryCharges, finalPrice = 0) => {
    const orderId = await generateOrderId();
    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
        const proId = cart[i].productId;
        const pro = await Product.findOne({ productID: proId }).populate("count", "productID count");
        const qty = cart[i].cartQuantity;
        if (qty > pro.count.count) {
            const lessPro = `Only ${pro.count.count} ${pro.productName} remaining in Inventory`;
            throw new Error(lessPro);
        } else {
            const p = pro.sellingPrice;
            const mrp = ((p) * (qty));
            const prizeNoTax = (mrp * 100)/(pro.gst + 100);
            taxes += mrp-prizeNoTax;
            finalPrice += mrp;
            price += prizeNoTax;
            const hsn=pro.gstCode;
            console.log("HSN",hsn)
            newCart.push({
                product: pro._id,
                productQuantity: qty,
                price: prizeNoTax,
                tax: mrp - prizeNoTax,
                finalPrice: mrp
            });
        }
    }
    finalPrice = await Number(finalPrice);
    const delChargesAfterDelChar = await Number(finalPrice) + await Number((finalPrice > 600) ? 0 : 80);
    const ord = new createOrder({
        orderId,
        cart: newCart,
        address,
        couponId,
        couponDiscount,
        price,
        taxes,
        deliveryCharges,
        finalPrice: delChargesAfterDelChar,
        COD
    });
    return ord.save();
};

module.exports = { createOrderFunction, createRazorpayOrder, createSaleAndOrder, generateOrderId };