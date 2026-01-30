//Dont Run Until it is required
//Dont Run Until it is required
//Dont Run Until it is required
//Dont Run Until it is required

const env = require('dotenv');
env.config();
const express = require('express')
const app = express();
const mongoose = require('mongoose')
const PORT = process.env.PORT;
const DB = process.env.DB;

mongoose.connect(DB, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });
const Product = require('../models/product');
const review = require('../models/review')

Product.find({}).then(pr=>{
    const upd = pr.map((e)=>{
        Product.findById(e._id).then(x=>{
            review.findById(x.reviews)
            // x.review.numberOfReviews = 
            x.save().then(y=>{
                console.log(y)
            })
        })
    })
})





app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});