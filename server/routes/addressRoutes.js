const express = require("express");
const router = express.Router();

const Address = require('../models/address'); // Import the model
const mongoose = require("mongoose");

// Helper function to validate MongoDB ObjectId
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// GET all addresses, optionally filter by user
router.get("/api/addresses", async (req, res) => {
  try {
    const { user } = req.query;

    console.log("GET /api/addresses - Query:", req.query);

    // If user ID is provided, validate it's a proper ObjectId
    const filter = {};
    if (user) {
      if (!isValidObjectId(user)) {
        return res.status(400).json({ 
          message: "Invalid user ID format", 
          details: "The provided user ID is not a valid MongoDB ObjectId"
        });
      }
      filter.user = user;
    }
    
    const addresses = await Address.find(filter).populate("user", "name email");
    console.log(`Found ${addresses.length} addresses`);
    
    res.json(addresses);
  } catch (error) {
    console.error("Error in GET /api/addresses:", error);
    res.status(500).json({ message: "Error fetching addresses", error: error.message });
  }
});

// GET address by ID
router.get("/api/addresses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`GET /api/addresses/${id}`);
    
    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      return res.status(400).json({ 
        message: "Invalid ID format", 
        details: "The provided ID is not a valid MongoDB ObjectId"
      });
    }
    
    const address = await Address.findById(id).populate("user", "name email");

    if (!address) {
      console.log(`Address not found with id: ${id}`);
      return res.status(404).json({ message: "Address not found" });
    }

    res.json(address);
  } catch (error) {
    console.error(`Error in GET /api/addresses/${req.params.id}:`, error);
    res.status(500).json({ message: "Error fetching address", error: error.message });
  }
});

// CREATE address (user ID must be provided in req.body.user)
router.post("/api/addresses", async (req, res) => {
  try {
    console.log("POST /api/addresses - Request body:", req.body);
    
    const { user, ...addressData } = req.body;

    // Check if user ID is provided
    if (!user) {
      console.log("User ID missing in request");
      return res.status(400).json({ 
        message: "User ID is required for address", 
        details: "Please provide a valid user ID in the request body"
      });
    }
    
    // Validate user ID format
    if (!isValidObjectId(user)) {
      console.log(`Invalid user ID format: ${user}`);
      return res.status(400).json({ 
        message: "Invalid user ID format", 
        details: "The provided user ID is not a valid MongoDB ObjectId"
      });
    }

    // Create and save new address
    const newAddress = new Address({ ...addressData, user });
    console.log("New address to save:", newAddress);
    
    const savedAddress = await newAddress.save();
    console.log("Address saved successfully:", savedAddress);
    
    res.status(201).json(savedAddress);
  } catch (error) {
    console.error("Error in POST /api/addresses:", error);
    
    // Provide detailed error information
    let errorMessage = "Error saving address";
    let errorDetails = error.message;
    
    if (error.name === "ValidationError") {
      errorMessage = "Validation error";
      errorDetails = Object.values(error.errors).map(err => err.message).join(', ');
    } else if (error.code === 11000) {
      errorMessage = "Duplicate key error";
      errorDetails = "An address with this information already exists";
    }
    
    res.status(400).json({ 
      message: errorMessage, 
      details: errorDetails,
      errorName: error.name
    });
  }
});

// UPDATE address by ID (via query param)
router.put("/api/addresses", async (req, res) => {
  const { id } = req.query;
  
  console.log(`PUT /api/addresses?id=${id} - Request body:`, req.body);

  if (!id) {
    console.log("ID parameter missing in request");
    return res.status(400).json({ 
      message: "ID parameter is required", 
      details: "Please provide an address ID in the query parameters"
    });
  }
  
  // Validate ID format
  if (!isValidObjectId(id)) {
    console.log(`Invalid ID format: ${id}`);
    return res.status(400).json({ 
      message: "Invalid ID format", 
      details: "The provided ID is not a valid MongoDB ObjectId"
    });
  }

  try {
    const updatedAddress = await Address.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updatedAddress) {
      console.log(`Address not found with id: ${id}`);
      return res.status(404).json({ message: "Address not found" });
    }

    console.log("Address updated successfully:", updatedAddress);
    res.json(updatedAddress);
  } catch (error) {
    console.error(`Error in PUT /api/addresses?id=${id}:`, error);
    
    let errorMessage = "Error updating address";
    let errorDetails = error.message;
    
    if (error.name === "ValidationError") {
      errorMessage = "Validation error";
      errorDetails = Object.values(error.errors).map(err => err.message).join(', ');
    }
    
    res.status(400).json({ 
      message: errorMessage, 
      details: errorDetails,
      errorName: error.name
    });
  }
});

// DELETE address by ID (via query param)
router.delete("/api/addresses", async (req, res) => {
  const { id } = req.query;
  
  console.log(`DELETE /api/addresses?id=${id}`);

  if (!id) {
    console.log("ID parameter missing in request");
    return res.status(400).json({ 
      message: "ID parameter is required", 
      details: "Please provide an address ID in the query parameters"
    });
  }
  
  // Validate ID format
  if (!isValidObjectId(id)) {
    console.log(`Invalid ID format: ${id}`);
    return res.status(400).json({ 
      message: "Invalid ID format", 
      details: "The provided ID is not a valid MongoDB ObjectId"
    });
  }

  try {
    const deletedAddress = await Address.findByIdAndDelete(id);

    if (!deletedAddress) {
      console.log(`Address not found with id: ${id}`);
      return res.status(404).json({ message: "Address not found" });
    }

    console.log("Address deleted successfully:", deletedAddress);
    res.json({ message: "Address deleted successfully", deletedAddress });

  } catch (error) {
    console.error(`Error in DELETE /api/addresses?id=${id}:`, error);
    res.status(500).json({ message: "Error deleting address", error: error.message });
  }
});

module.exports = router;