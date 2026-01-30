const mongoose = require("mongoose")
const ordersSchema = {
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    cart: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
        },
        productQuantity: {
            type: Number,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        finalPrice: {
            type: Number,
            required: true
        },
        hsn: {
            type: String,
           
          }
    }],
    address: {
        Type:{
            type:String,
            enum:["Work","Home"]
        },
        Name: String,
        Phone: String,
        Pincode: Number,
        Landmark: String,
        Locality: String,
        Address: String,
        State: String,
        AlternatePhone: String,
        City: String,
        AddrType:String
    },
    couponId: {
        type: String
    },
    couponDiscount: {
        type: Number
    },
    price: {
        type: Number,
        required: true
    },
    taxes: Number,
    deliveryCharges: Number,
    finalPrice: {
        type: Number,
        required: true
    },
    COD: {
        type: Boolean,
        required: true
    }
}
const createdOrder = mongoose.model('createdOrder', ordersSchema);
module.exports = createdOrder