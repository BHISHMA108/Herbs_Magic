const Product = require("../../../models/product");
const Image = require("../../../models/image");
const ProductDomain = require("../../../models/productDomain");
const InventoryCount = require("../../../models/inventoryCount");
const Review = require("../../../models/review");
const updatedReviewAdd = require("../fun/updatedReviewAdd");
const { json } = require("express/lib/response");
const User = require("../../../models/user");
const ExcelJS = require("exceljs");
const logProductReviews = require("../User/logsController/logProductReviews");
const logCoinsClaimedToExcel = require("../User/logsController/logCoinsClaimed");
const logProductVisits = require("../User/logsController/logProductVisit");
const fs = require("fs").promises;

function addLeadingZero(number) {
  number += 1;
  let numberString = number.toString();
  while (numberString.length < 3) {
    numberString = "0" + numberString;
  }
  return numberString;
}

const createNewProduct = async (req, res) => {
  let productData = req.body;

  // Price Handling Logic
  productData.offerPrice = productData.offerPrice || productData.mrpPrice;
  productData.offerPrice =
    productData.offerPrice > productData.mrpPrice
      ? productData.mrpPrice
      : productData.offerPrice;
  productData.sellingPrice = productData.sellingPrice || productData.mrpPrice;
  productData.sellingPrice =
    productData.sellingPrice > productData.mrpPrice
      ? productData.mrpPrice
      : productData.sellingPrice;

  try {
    // Required Fields Validation
    const requiredFields = [
      "productName", // productID is generated now
      "productType",
      "productDomain",
      "mrpPrice",
      // "offerPrice", // Calculated
      // "sellingPrice", // Calculated
      "gst",
      "gstCode",
      "skinType",
      "materialTypeFree",
      "description",
      "genderTarget",
      "category",
    ];
    const missingFields = requiredFields.filter(
      (key) =>
        !productData[key] ||
        (Array.isArray(productData[key]) && productData[key].length === 0) || // Check for empty arrays too
        (typeof productData[key] === "string" && productData[key].trim() === "")
    );

    if (missingFields.length > 0) {
      return res
        .status(400)
        .json({ error: `Missing fields: ${missingFields.join(", ")}` });
    }

    // Generate the UNIQUE productID FIRST!
    // productData.productID = crypto.randomUUID() + productData.productID; // This seems overly complex, maybe just UUID?
    productData.productID = crypto.randomUUID(); // Using standard UUID

    // --- Image Handling ---
    console.log("Received productData.image:", productData.image);
    console.log("Type of received image:", typeof productData.image);

    let imageIds = [];
    if (!Array.isArray(productData.image)) {
      if (typeof productData.image === "string") {
        try {
          productData.image = JSON.parse(productData.image);
        } catch (parseError) {
          console.error("Image parsing error:", parseError);
          return res.status(400).json({
            error:
              "Invalid image data format. Expected an array of image URLs.",
          });
        }
      } else if (
        productData.image &&
        typeof productData.image === "object" &&
        !Array.isArray(productData.image)
      ) {
        // Handle case where it might be an object with numeric keys from FormData if not parsed correctly client-side
        productData.image = Object.values(productData.image);
      } else {
        console.error("Unexpected image data type:", typeof productData.image);
        return res.status(400).json({
          error: "Invalid image data type. Expected an array of image URLs.",
        });
      }
    }
    // Ensure it's definitely an array now
    if (!Array.isArray(productData.image)) {
      console.error(
        "Image data is not an array after processing:",
        productData.image
      );
      return res.status(400).json({
        error: "Processed image data is not an array.",
      });
    }

    // Check if images array is empty AFTER potential parsing
    if (productData.image.length === 0) {
      return res.status(400).json({
        error: "Missing field: image (at least one image is required)",
      });
    }

    for (let i = 0; i < productData.image.length; i++) {
      const imageUrl = productData.image[i];
      if (typeof imageUrl !== "string" || !imageUrl.trim()) {
        console.warn(`Skipping invalid image URL at index ${i}:`, imageUrl);
        continue; // Skip if URL is not a valid string
      }
      try {
        // Find existing or create new Image document
        let existingImage = await Image.findOne({
          imageData: imageUrl, // Simpler query if imageData is just the URL string
        });

        if (!existingImage) {
          existingImage = await new Image({
            imageId: `${productData.productID}-img-${i}`, // Unique imageId
            productName: productData.productName,
            imageData: [imageUrl], // Assuming imageData is an array in the schema
          }).save();
        }
        imageIds.push(existingImage._id);
      } catch (imageError) {
        console.error(`Error saving image ${i}:`, imageError);
        // Decide if one image error should stop the whole process
        return res
          .status(500)
          .json({ error: `Failed to process image: ${imageError.message}` });
      }
    }
    // Ensure we have image IDs after processing
    if (imageIds.length === 0) {
      return res
        .status(400)
        .json({ error: "No valid images could be processed or saved." });
    }

    // --- Database Operations (Sequential) ---

    // 1. Create InventoryCount
    const savedCount = await new InventoryCount({
      productID: productData.productID, // Use the generated productID
      count: productData.initialCount || 0, // Add initial count from body or default to 0
    }).save();

    // 2. Create Product (without review reference initially)
    const newProduct = new Product({
      image: imageIds, // Use the collected image IDs
      productID: productData.productID,
      productName: productData.productName,
      productType: productData.productType,
      productDomain: productData.productDomain,
      mrpPrice: productData.mrpPrice,
      offerPrice: productData.offerPrice,
      sellingPrice: productData.sellingPrice,
      gst: productData.gst,
      gstCode: productData.gstCode,
      skinType: productData.skinType,
      productBenefits: productData.productBenefits,
      specialIngredients: productData.specialIngredients,
      materialTypeFree: productData.materialTypeFree,
      ingredients: productData.ingredients,
      genderTarget: productData.genderTarget,
      directions: productData.directions,
      description: productData.description,
      customerAgeGroup: productData.customerAgeGroup,
      recommendedUses: productData.recommendedUses,
      specialFeatures: productData.specialFeatures,
      approvedBy: productData.approvedBy,
      recyclable: productData.recyclable,
      status: productData.status,
      trendingNow: productData.trendingNow,
      newArrival: productData.newArrival,
      bestSeller: productData.bestSeller,
      category: productData.category,
      keywords: productData.keywords,
      productIngredients: productData.productIngredients,
      count: savedCount._id, // Reference InventoryCount
      // reviews: OMITTED FOR NOW - will be added in step 5
      // review: OMITTED FOR NOW - assuming this object is derived or not needed at creation
      featuredItem: productData.featuredItem,
      // Default logs/views/orders will be handled by schema defaults
    });
    const savedProduct = await newProduct.save();

    // 3. Create Review Container (linking back to the saved Product)
    const savedReview = await new Review({
      product: savedProduct._id, // <--- LINK TO THE PRODUCT ID
      productName: savedProduct.productName, // Use name from saved product
      reviews: [], // Start with empty reviews array
    }).save();

    // 4. Update the Product with the Review Container reference
    savedProduct.reviews = savedReview._id; // Add the reference
    // If you have the `review` object for aggregate data, initialize it here if needed
    // savedProduct.review.reviews = savedReview._id; // If you keep the nested 'review' object
    savedProduct.review = {
      // Initialize the aggregate object if you use it
      reviews: savedReview._id,
      numberOfReviews: 0,
      averageReview: 0,
    };
    await savedProduct.save(); // Save the update

    // 5. Populate and Respond
    const populatedProduct = await Product.findById(savedProduct._id)
      .populate("productType", "typeId name")
      .populate("productDomain", "domainId name initials")
      .populate("image", "imageId productName imageData")
      .populate("count", "productID count")
      .populate("reviews") // Populate the main review container reference
      // .populate('review.reviews') // Populate the nested reference if you use it
      .exec();

    console.log(
      "New Product",
      populatedProduct.productName,
      "Added to Database with ID:",
      populatedProduct._id
    );
    res.status(201).json({
      message: `${populatedProduct.productName} Added To Database`,
      productSaved: populatedProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    // Check for specific Mongoose validation errors
    if (error.name === "ValidationError") {
      return res
        .status(400)
        .json({ error: error.message, details: error.errors });
    }
    // Check for duplicate key errors (e.g., unique productID if not using UUID)
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "Duplicate key error.", details: error.keyValue });
    }
    res
      .status(500)
      .json({ error: "Failed to create product.", message: error.message });
  }
};

const getAllProducts = (req, res) => {
  Product.find()
    .populate("productType", "typeId name")
    .populate("productDomain", "domainId name initials")
    .populate("image", "imageId productName imageData")
    .populate("count", "productID count")
    .then((products) => {
      res.json(products);
    })
    .catch((err) => {
      console.log(err);
      res.json(err);
    });
};

const getTrendingProducts = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $match: { trending: true },
      },
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      // {
      //   $lookup: {
      //     from: 'inventorycounts', // Replace with the actual name of the count collection
      //     localField: 'count',
      //     foreignField: '_id',
      //     as: 'count'
      //   }
      // },
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          // count: { $arrayElemAt: ['$count', 0] }
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getBestSellers = async (req, res) => {
  // NOTE: This function now gets the MOST RECENT products, not best sellers,
  // but retains the original name as requested.
  try {
    const limit = 6; // Define the limit

    const recentProducts = await Product.aggregate([
      // 1. Sort by _id descending to get the most recent documents first
      {
        $sort: { _id: -1 },
        // If you have a specific 'createdAt' field managed by Mongoose timestamps:
        // $sort: { createdAt: -1 }
      },

      // 2. Limit the results *after* sorting
      {
        $limit: limit,
      },

      // 3. Lookups for related data (Type, Domain, Image)
      //    Removed the incorrect 'review' lookup as averageReview is on Product model itself.
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productTypeData", // Use temp name
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomainData", // Use temp name
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image", // Assuming 'image' field in Product holds ObjectId(s) for Image documents
          foreignField: "_id",
          as: "imageData", // Use temp name
        },
      },
      {
        $lookup: {
          from: "inventorycounts",
          localField: "count",
          foreignField: "_id",
          as: "inventoryCountData",
        },
      },

      // 4. Project the desired fields
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          // Extract the first element from the lookup arrays
          productType: { $arrayElemAt: ["$productTypeData", 0] },
          productDomain: { $arrayElemAt: ["$productDomainData", 0] },
          image: { $arrayElemAt: ["$imageData", 0] }, // Get the first image document

          // Get the average review directly from the Product document's 'review' field
          // Adjust the field path if your schema stores it differently (e.g., just 'averageReview')
          review: "$review.averageReview", // Assuming structure is { review: { averageReview: Number, ... } }

          productCount: { $arrayElemAt: ["$inventoryCountData.count", 0] },
        },
      },

      // 5. Refine the image field to include only the first imageData URL
      {
        $addFields: {
          // Check your Image schema structure. This assumes 'imageData' field in the Image doc is an array of URLs.
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    // Note: The variable name 'newProducts' from the original function is kept,
    // but it now contains recent products. You might want to rename it for clarity.
    res.status(200).json(recentProducts);
  } catch (error) {
    console.error("Error fetching recent products (in getBestSellers):", error); // Added context
    res.status(500).json({ error: "Internal server error" });
  }
};

const getBestSellersAll = async (req, res) => {
  try {
    const bestSellingProductsSorted = await Product.aggregate([
      // 1. Filter for products marked as best sellers
      {
        $match: { bestSeller: true },
      },

      // 2. Sort the results by _id descending (most recent first)
      {
        $sort: { _id: -1 },
        // If using timestamps: { $sort: { createdAt: -1 } }
      },

      // 3. Lookups for related data
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productTypeData", // Use consistent temp names
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomainData", // Use consistent temp names
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "imageData", // Use consistent temp names
        },
      },
      // Removed commented-out count
      //  lookup

      // 4. Project the desired fields
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          productID: 1,
          genderTarget: 1, // Assuming you want this field based on original code
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          // Use the temp names from lookup and $arrayElemAt
          productType: { $arrayElemAt: ["$productTypeData", 0] },
          productDomain: { $arrayElemAt: ["$productDomainData", 0] },
          image: { $arrayElemAt: ["$imageData", 0] },
          // Assuming 'review' field might also be relevant here like in the first function
          // Add this if needed, adjust path as necessary:
          // review: "$review.averageReview",
        },
      },

      // 5. Refine the image field
      {
        $addFields: {
          // Ensure this matches the structure from $project and your Image schema
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    // Renamed variable for clarity
    res.status(200).json(bestSellingProductsSorted);
  } catch (error) {
    console.error("Error fetching all best sellers (sorted by recent):", error); // Added context
    res.status(500).json({ error: "Internal server error" });
  }
};

const getNewArrivals = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $match: { newArrival: true },
      },
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      {
        $lookup: {
          from: "products", // Assuming the name of the reviews collection is 'reviews'
          localField: "_id", // Assuming the product's _id is used in the reviews collection to reference the product
          foreignField: "_id", // Assuming the field in the reviews collection referencing the product is 'productId'
          as: "review",
        },
      },
      {
        $lookup: {
          from: "inventorycounts",
          localField: "count",
          foreignField: "_id",
          as: "inventoryCountData",
        },
      },
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          genderTarget: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          review: {
            $arrayElemAt: ["$review.review.averageReview", 0],
          },
          productCount: { $arrayElemAt: ["$inventoryCountData.count", 0] },
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
      {
        $limit: 6, // Add this stage to limit the result to the first 6 products
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getNewArrivalsAll = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $match: { newArrival: true },
      },
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "products", // Assuming the name of the reviews collection is 'reviews'
          localField: "_id", // Assuming the product's _id is used in the reviews collection to reference the product
          foreignField: "_id", // Assuming the field in the reviews collection referencing the product is 'productId'
          as: "review",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      {
        $lookup: {
          from: "products", // Assuming the name of the reviews collection is 'reviews'
          localField: "_id", // Assuming the product's _id is used in the reviews collection to reference the product
          foreignField: "_id", // Assuming the field in the reviews collection referencing the product is 'productId'
          as: "review",
        },
      },
      // {
      //   $lookup: {
      //     from: 'inventorycounts', // Replace with the actual name of the count collection
      //     localField: 'count',
      //     foreignField: '_id',
      //     as: 'count'
      //   }
      // },
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          genderTarget: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          review: {
            $arrayElemAt: ["$review.review.averageReview", 0],
          },
          // count: { $arrayElemAt: ['$count', 0] }
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getProductsCategoryWise = async (req, res) => {
  try {
    // Wrap the whole logic in a try...catch
    const categoryName = req.params.categoryName; // Get the category name

    // 1. Find the product domain
    const productDomain = await ProductDomain.findOne({ name: categoryName });

    // 2. Check if a domain was found
    if (!productDomain) {
      // If no domain is found, return a 404 (Not Found) response
      return res.status(404).json({
        error: `Category '${categoryName}' not found.`,
      });
    }

    // 3. If found, *now* safely get the _id
    const domainId = productDomain._id;

    // 4. Proceed with your aggregation using the found domainId
    const newProducts = await Product.aggregate([
      {
        $match: { productDomain: domainId }, // Use the domainId variable here
      },
      // ... rest of your aggregation pipeline remains the same ...
      {
        $lookup: {
          from: "producttypes",
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains",
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "images",
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      {
        $lookup: {
          from: "reviews", // Make sure this is the correct collection name for reviews associated with products
          localField: "reviews", // Check if 'reviews' is the correct field in Product linking to the Review document _id
          foreignField: "_id", // Assuming the 'reviews' field in Product stores the _id of the Review document
          as: "reviewData", // Use a different name to avoid conflict with the 'reviews' field inside the Review document
        },
      },
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          genderTarget: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          // Access the averageReview correctly after the lookup
          review: { $arrayElemAt: ["$reviewData.averageReview", 0] }, // Adjusted path based on lookup 'as' name
          // count: { $arrayElemAt: ['$count', 0] } // You seem to have commented out the count lookup, ensure this is intended
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    // Catch potential errors during the database query or processing
    console.error("Error fetching products by category:", error); // Log the specific error
    res
      .status(500)
      .json({ error: "Internal server error while fetching products." }); // Send generic error to client
  }
};

const exploreProductsAll = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },

      {
        $project: {
          _id: 1,
          productName: 1,
          newArrival: 1,
          bestSeller: 1,
          mrpPrice: 1,
          genderTarget: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          // count: { $arrayElemAt: ['$count', 0] }
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const AllProductsAdmin = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "inventorycounts", // Replace with the actual name of the count collection
          localField: "count",
          foreignField: "_id",
          as: "count",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      {
        $project: {
          _id: 1,
          productName: 1,
          newArrival: 1,
          bestSeller: 1,
          mrpPrice: 1,
          sellingPrice: 1,
          genderTarget: 1,
          productID: 1,
          gst: 1,
          gstCode: 1,
          skinType: 1,
          materialTypeFree: 1,
          description: 1,
          category: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          count: { $arrayElemAt: ["$count", 0] },
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getProductById = (req, res) => {
  const { productID } = req.params;
  console.log(productID);

  Product.findOneAndUpdate(
    { productID }, // Increment views field by 1
    { new: true }
  )
    .populate("productType", "typeId name")
    .populate("productDomain", "domainId name initials")
    .populate("image", "imageId productName imageData")
    .populate("count", "productID count")
    .then((product) => {
      if (!product) {
        return res
          .status(404)
          .json({ error: `Product with ID ${productID} not found` });
      }
      const productN = product.productName;
      //console.log(productN)
      logProductVisits(productID, productN);
      res.json(product);
    })
    .catch((error) => {
      console.log(error);
      res.status(400).json({ error: error.message });
    });
};

const updateProduct = async (req, res) => {
  const { _id, ...productData } = req.body; // Separate the product ID from the rest of the data

  if (!_id) {
    return res
      .status(400)
      .json({ error: "Product ID (_id) is required for update." });
  }

  // --- Price Handling Logic (optional but good practice) ---
  if (productData.mrpPrice !== undefined) {
    productData.offerPrice = productData.offerPrice ?? productData.mrpPrice;
    productData.offerPrice = Math.min(
      productData.offerPrice,
      productData.mrpPrice
    );

    productData.sellingPrice = productData.sellingPrice ?? productData.mrpPrice;
    productData.sellingPrice = Math.min(
      productData.sellingPrice,
      productData.mrpPrice
    );
  }
  // --- End Price Handling ---

  console.log("Received productData.image:", productData.image);
  try {
    // --- Image Handling ---
    let imageIds = [];
    if (productData.image && Array.isArray(productData.image)) {
      for (let i = 0; i < productData.image.length; i++) {
        const imageUrl = productData.image[i];
        if (!imageUrl || typeof imageUrl !== "string") continue; // Skip invalid entries

        try {
          // Find existing image by URL or create a new one
          let existingImage = await Image.findOne({
            imageData: { $in: [imageUrl] },
          });

          if (!existingImage) {
            // Generate a unique imageId (optional, depends on your Image schema requirements)
            const uniqueImageId = `${
              productData.productName || "product"
            }-${Date.now()}-img-${i}`;
            console.log(`Creating new image document for URL: ${imageUrl}`); // Debug log
            existingImage = await new Image({
              imageId: uniqueImageId, // Make sure Image model has imageId
              productName: productData.productName || "Unknown Product", // Provide a default
              imageData: [imageUrl], // Store URL in the array as per schema
            }).save();
          }
          imageIds.push(existingImage._id);
        } catch (imageError) {
          console.error(`Error processing image URL ${imageUrl}:`, imageError);
          // Decide how to handle: skip image, return error?
          // For now, we'll log and continue, potentially missing an image link.
        }
      }
    }
    // --- End Image Handling ---

    // --- Prepare Update Payload ---
    const updatePayload = {
      ...productData, // Include all other fields sent from frontend
    };

    // Only include 'image' field if new image IDs were processed
    if (
      imageIds.length > 0 ||
      (productData.image && productData.image.length === 0)
    ) {
      // If productData.image was sent (even if empty), update it.
      // If it wasn't sent, don't touch the existing images.
      updatePayload.image = imageIds;
    } else if (
      productData.hasOwnProperty("image") &&
      productData.image === null
    ) {
      // Handle explicit removal of all images if needed
      updatePayload.image = [];
    }
    // else {
    // If productData.image was NOT sent in the request body, remove it
    // from updatePayload so mongoose doesn't try to set it to undefined.
    // delete updatePayload.image;  <-- Alternative: Only update if `image` is in productData
    // }

    // Include productIngredients if sent
    if (productData.productIngredients !== undefined) {
      updatePayload.productIngredients = productData.productIngredients;
    }

    // Remove _id from the payload itself, as it's used in findByIdAndUpdate's first argument
    delete updatePayload._id;

    // --- Perform Update ---
    const updatedProduct = await Product.findByIdAndUpdate(
      _id, // The ID of the product to update
      updatePayload, // The data to update
      { new: true } // Return the updated document
    )
      .populate("productType", "typeId name") // Populate as needed
      .populate("productDomain", "domainId name initials")
      .populate("image", "imageId productName imageData")
      .populate("count", "productID count")
      .populate("reviews", "productName") // Assuming 'reviews' is the ObjectId ref field
      .exec(); // Execute the query

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found." });
    }

    // --- Success Response ---
    res.status(200).json({
      // Use 200 OK for successful updates
      message: `Made Changes To : ${updatedProduct.productName}`,
      product: updatedProduct,
    });
  } catch (error) {
    console.error("An error occurred during product update:", error);
    // More specific error checking if needed (e.g., validation errors)
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res
      .status(500)
      .json({ error: "Internal server error during product update." });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { _id } = req.body;

    await Product.findByIdAndDelete(_id);

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const addReview = async (req, res) => {
  const {
    productReviewsId,
    review,
    image,
    headline,
    stars,
    product_id,
    user_name,
  } = req.body;

  try {
    // Find the product
    const pr = await Product.findById(product_id);
    if (!pr) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Update review statistics
    const upd = await updatedReviewAdd(
      pr.review.averageReview,
      pr.review.numberOfReviews,
      stars
    );
    pr.review.numberOfReviews += 1;

    // Determine user name - prioritize user_name from request, then try to construct from user object
    let displayName = user_name; // Use the user_name passed from the frontend

    // Fallback to firstName + lastName if user_name is not provided
    if (!displayName && req.user) {
      // Check if firstName and lastName exist before concatenating
      const firstName = req.user.firstName || "";
      const lastName = req.user.lastName || "";

      // Only use this if we have at least one name component
      if (firstName || lastName) {
        displayName = `${firstName} ${lastName}`.trim();
      }
    }

    // Final fallback
    if (!displayName) {
      displayName = req.user?.username || "Anonymous User";
    }

    // Create review object
    const reviewToAdd = {
      user_id: req.user._id,
      user_name: displayName, // Use our determined username
      review: review,
      stars: stars,
      headline: headline,
      image: image,
      user_phone: req.user?.phone || "",
    };

    // Log for debugging
    console.log("Adding review with user_name:", displayName);

    // Add review to product
    await Review.findByIdAndUpdate(productReviewsId, {
      $push: { reviews: reviewToAdd },
    });

    // Update product review stats
    await Product.findByIdAndUpdate(product_id, {
      review: {
        averageReview: upd,
        numberOfReviews: pr.review.numberOfReviews,
      },
    });

    // Award coins to user
    try {
      const user = await User.findOne({
        _id: req.user._id,
      }).populate("coins");

      if (user && user.coins) {
        user.coins.silver_coins += 100;
        logCoinsClaimedToExcel(
          user.email,
          user.username,
          "Silver Coins",
          100,
          "Review Added to Product"
        );
        await user.coins.save();
      }

      logProductReviews(product_id, review, stars, user.username, user.email);
      await user.save();

      res.status(200).json({
        message: "Review and coins added successfully.",
      });
    } catch (e) {
      console.error("Error awarding coins:", e);
      // Still return success since the review was added
      res.status(200).json({
        message:
          "Review added successfully, but there was an issue with awarding coins.",
      });
    }
  } catch (error) {
    console.error("Error in addReview:", error);
    res
      .status(500)
      .json({ error: "An error occurred while adding the review." });
  }
};

const review = (req, res) => {
  const { reviews } = req.body;

  // Basic validation: Check if the ID was provided
  if (!reviews) {
    return res
      .status(400)
      .json({ message: "Review ID is required in the request body." });
  }

  Review.findById(reviews)
    .select({ _id: 0, productName: 0, "reviews.image": 0 })
    .sort({ createdAt: -1 })
    .then((rev) => {
      // --- FIX: Check if a document was found ---
      if (!rev) {
        // If rev is null, the review was not found
        return res
          .status(404)
          .json({ message: "Review not found with the provided ID." });
      }
      // --- End Fix ---

      // If found, send the reviews property
      res.status(200).json(rev.reviews);
    })
    .catch((err) => {
      // --- ADDED: Handle potential database errors ---
      console.error("Database error fetching review:", err);
      res
        .status(500)
        .json({ message: "Internal server error while fetching review." });
      // --- End Added ---
    });
};

const productNames = async (req, res) => {
  const products = await Product.find()
    .select("productName productID skinType")
    .populate("productDomain", "name");

  res.status(200).json(products);
};

const featuredItems = async (req, res) => {
  try {
    const newProducts = await Product.aggregate([
      {
        $match: { featuredItem: true },
      },

      {
        $lookup: {
          from: "products", // Assuming the name of the reviews collection is 'reviews'
          localField: "_id", // Assuming the product's _id is used in the reviews collection to reference the product
          foreignField: "_id", // Assuming the field in the reviews collection referencing the product is 'productId'
          as: "review",
        },
      },
      {
        $lookup: {
          from: "producttypes", // Replace with the actual name of the productType collection
          localField: "productType",
          foreignField: "_id",
          as: "productType",
        },
      },
      {
        $lookup: {
          from: "productdomains", // Replace with the actual name of the productDomain collection
          localField: "productDomain",
          foreignField: "_id",
          as: "productDomain",
        },
      },
      {
        $lookup: {
          from: "images", // Replace with the actual name of the image collection
          localField: "image",
          foreignField: "_id",
          as: "image",
        },
      },
      // {
      //   $lookup: {
      //     from: 'inventorycounts', // Replace with the actual name of the count collection
      //     localField: 'count',
      //     foreignField: '_id',
      //     as: 'count'
      //   }
      // },
      {
        $project: {
          _id: 1,
          productName: 1,
          mrpPrice: 1,
          productID: 1,
          gst: 1,
          sellingPrice: 1,
          offerPrice: 1,
          productType: { $arrayElemAt: ["$productType", 0] },
          productDomain: { $arrayElemAt: ["$productDomain", 0] },
          image: { $arrayElemAt: ["$image", 0] },
          review: {
            $arrayElemAt: ["$review.review.averageReview", 0],
          },
          // count: { $arrayElemAt: ['$count', 0] }
        },
      },
      {
        $addFields: {
          "image.imageData": {
            $arrayElemAt: ["$image.imageData", 0],
          },
        },
      },

      {
        $limit: 6, // Add this stage to limit the result to the first 6 products
      },
    ]);

    res.status(200).json(newProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
const addFeaturedItem = async (req, res) => {
  try {
    const { productID } = req.body;
    const productdb = await Product.findOne({ productID: productID });
    const productId = productdb._id;

    const productup = await Product.findByIdAndUpdate(
      productId,
      { $set: { featuredItem: true } }, // Use $set instead of $push
      { new: true } // To return the updated document
    ).select("featuredItem");

    res.status(200).json(productup.featuredItem);
  } catch (error) {
    res.status(500).json({ message: "Incorrect details or Server error" });
  }
};

const removeFeaturedItem = async (req, res) => {
  try {
    const { productID } = req.body;
    const productdb = await Product.findOne({ productID: productID });
    const productId = productdb._id;

    const productup = await Product.findByIdAndUpdate(
      productId,
      { $set: { featuredItem: false } }, // Use $set instead of $push
      { new: true } // To return the updated document
    ).select("featuredItem");

    res.status(200).json(productup.featuredItem);
  } catch (error) {
    res.status(500).json({ message: "Incorrect details or Server error" });
  }
};

const getProductByIngredient = async (req, res) => {
  const ing = req.params.ing.toString();
  console.log(ing);
  const p = await Product.find({ ingredients: ing }).populate(
    "image",
    "imageId productName imageData"
  );
  res.json({ message: "Products retreived Successfully", products: p });
};

module.exports = {
  getProductByIngredient,
  createNewProduct,
  getAllProducts,
  getTrendingProducts,
  getBestSellers,
  getBestSellersAll,
  getNewArrivals,
  getNewArrivalsAll,
  getProductsCategoryWise,
  exploreProductsAll,
  AllProductsAdmin,
  getProductById,
  updateProduct,
  deleteProduct,
  addReview,
  review,
  productNames,
  featuredItems,
  addFeaturedItem,
  removeFeaturedItem,
};
