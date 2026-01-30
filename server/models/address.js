const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Reference to the User model
    required: true,
  },
  flat: String,
  street: String,
  pincode: String,
  fullName: String,
  contact: String,
  email: String,
  addressType: String,
  defaultAddress: {
    type: Boolean,
    default: false,
  },
});

const Address = mongoose.model("Address", addressSchema);

module.exports = Address;
