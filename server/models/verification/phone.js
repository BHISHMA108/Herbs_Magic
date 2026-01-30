const mongoose = require('mongoose');

const phoneSchema = new mongoose.Schema({
    phoneNumber: {
        type: String,
        required: true,
        unique: true,
    },
    otp:{
        type: String,
        default: '000000',
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    verificationStatus: {
        type: Boolean,
        required: true,
        default: false,
    },
});

const OTPVerification = mongoose.model('OTPVerification', phoneSchema);

module.exports = OTPVerification;
