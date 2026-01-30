// // models/Registration.js

// module.exports = (connection)=>{
//   const mongoose = require("mongoose")

//   const registrationSchema = new mongoose.Schema({
//   fullName: { type: String, required: true },
//   email: { type: String, required: true },
//   phone: { type: String, required: true },
//   city: { type: String, required: true },
//   notes: { type: String },
//   session: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
// });
// return connection.model("Registration", registrationSchema);
// }

// models/Registration.js
import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  city: { type: String, required: true },
  notes: { type: String },
  session: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Registration = mongoose.model("Registration", registrationSchema);
export default Registration;
