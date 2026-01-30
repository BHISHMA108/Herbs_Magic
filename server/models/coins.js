const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const coinSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",

      },
    
    gold_coins : {
        type : Number,
        default: 3000 
    },
    silver_coins:{
        type:Number,
        default: 0
    }
})

// creating coins model

const Coins = mongoose.model("Coins",coinSchema);

module.exports = Coins; 