const mongoose = require('mongoose');
const emailSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    otp: {
        type: Number,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    verification_status: {
        type: Boolean,
        required: true,
        default: false,
    },
});

const Email = mongoose.model('Email', emailSchema);
module.exports = Email