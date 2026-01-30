const getRegistrationModel = require("../models/Registration");
const { MongoClient } = require("mongodb");
const Razorpay = require("razorpay");
require("dotenv").config();

const mongoose = require("mongoose");

const razorpay = new Razorpay({
  key_id: process.env.KEY_ID,
  key_secret: process.env.KEY_SECRET
});

exports.registerUser = async (req, res) => {
  try {
    const newRegistration = new Registration(req.body);
    await newRegistration.save();
    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    console.error(" Registration failed:", err);
    res.status(500).json({ error: "Registration failed", details: err });
  }
};

exports.register = async (req, res) => {
  try {
    const { fullName, email, phone, city, notes, session } = req.body;

    if (!fullName || !email || !phone || !city || !session) {
      return res.status(400).json({ error: "All required fields must be filled" });
    }

    const client = await MongoClient.connect(process.env.Session_MONGO_URI, {
      useUnifiedTopology: true
    });
    const db = client.db(process.env.Session_DB_NAME);

    const result = await db.collection("records").insertOne({
      fullName,
      email,
      phone,
      city,
      notes,
      session,
      createdAt: new Date()
    });

    client.close();
    res.status(201).json({ message: "Registration stored successfully", id: result.insertedId });
  } catch (error) {
    console.error(" Error saving registration:", error);
    res.status(500).json({ error: "Failed to store registration" });
  }
};

exports.fetchrecords = async (req, res) => {
  try {
    const client = await MongoClient.connect(process.env.Session_MONGO_URI, {
      useUnifiedTopology: true
    });
    const db = client.db(process.env.Session_DB_NAME);

    const records = await db.collection("records").find({}).toArray();

    client.close();
    res.status(200).json(records);
  } catch (err) {
    console.error(" Error fetching records:", err);
    res.status(500).json({ error: "Failed to fetch records" });
  }
};

exports.createorder = async (req, res) => {
  const { amount } = req.body;

  if (!amount || typeof amount !== "number") {
    return res.status(400).json({ error: "Invalid amount provided" });
  }

  const options = {
    amount,
    currency: "INR",
    receipt: `receipt_order_${Date.now()}`
  };

  try {
    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    console.error(" Razorpay order error:", error);
    res.status(500).json({ error: "Razorpay order creation failed" });
  }
};
