const mongoose = require("mongoose");
const aboutUsSchema = mongoose.Schema({
    name: {
        type: String,
    },
    heading: {
        type: String
    },
    description: {
        type: String
    },
    review: {
        type:Number
    },
    banner: {
        type:String
    },
});
const aboutUs = mongoose.model('aboutUs', aboutUsSchema);
module.exports = aboutUs;

