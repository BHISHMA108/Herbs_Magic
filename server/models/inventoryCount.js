const mongoose = require('mongoose');
const inventoryCountSchema = new mongoose.Schema({
    productID: {
        type: String,
        required: true,
        unique: true
    },
    count:{
        type:Number,
        required:true
    }
});

const InventoryCount = mongoose.model('InventoryCount', inventoryCountSchema);

module.exports = InventoryCount;