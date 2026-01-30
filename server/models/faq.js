const mongoose = require("mongoose");
const faqSchema = mongoose.Schema({
    question: {
        type: String,
        unique: true
    },
    answer: {
        type: String
    }
});
const FAQs = mongoose.model('FAQs', faqSchema);
module.exports = FAQs;

