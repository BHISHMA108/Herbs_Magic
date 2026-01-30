//Dont Run Until it is required
//Dont Run Until it is required
//Dont Run Until it is required
//Dont Run Until it is required

// OfferPrice and sellingPrice changes on all products..

const env = require('dotenv');
env.config();
const express = require('express')
const app = express();
const mongoose = require('mongoose')
const PORT = 5000;
const DB = process.env.DB;

mongoose.connect("mongodb+srv://herbsmagic:HerbsMagic1234@herbsmagic.tmwke8h.mongodb.net/herbsmagic", { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });
    
const Product = require('../models/product');

const makeOfferandSellingChanges =  async () => {
    await Product.find({}).then((prods) => {
        prods.map((prod) => {
            if (!prod.offerPrice){
                prod.offerPrice = prod.mrpPrice;
                prod.save();
            } else {
                if (prod.offerPrice > prod.mrpPrice){
                    prod.offerPrice = prod.mrpPrice;
                    prod.save();
                }
            }
            if (!prod.sellingPrice){
                prod.sellingPrice = prod.mrpPrice;
                prod.save();
            } else {
                if (prod.sellingPrice > prod.mrpPrice){
                    prod.sellingPrice = prod.mrpPrice;
                    prod.save();
                }
            }
        });
    });    
}

makeOfferandSellingChanges();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});