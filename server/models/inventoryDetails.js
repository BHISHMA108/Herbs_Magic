const mongoose = require('mongoose');
const inventoryDetailsSchema = new mongoose.Schema({
    productID: {
        type: String,
        required: true,
        ref: 'Product'
    },
    productName: {
        type: String,
        required: true,
    },
    productType: {
        type: String,
        required: true,
    },
    productDomain: {
        type: String,
        required: true,
    },
    operation: {
        type: String,
        required: true
    },
    productCount: {
        type: Number,
        required: true,
    },
    dateTime: {
        type: Date,
        default: Date.now
    },
    orderId: {
        type: String,
        required: true,
    }
})
const inventoryDetails = mongoose.model("inventoryDetails", inventoryDetailsSchema);
module.exports = inventoryDetails