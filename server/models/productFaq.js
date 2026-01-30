const mongoose = require('mongoose');
const productFaqsSchema = new mongoose.Schema({
    productName:{
        type:String
    },
    faqs: [
        {
            question: {
                type: String,
            },
            answer: {
                type: String,
            }
        }
    ]
})

const productFAQs = mongoose.model('productFaqs', productFaqsSchema);

module.exports = productFAQs;