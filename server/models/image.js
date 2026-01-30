const mongoose = require('mongoose');
const imageSchema = new mongoose.Schema({
    imageId:{
        type : String,
        required:true,
        unique:true
    },
    productName:{
        type:String,
        required:true
    },
    imageData:[{
        type:String
    }]
});

const Image = mongoose.model('Image', imageSchema);

module.exports = Image;