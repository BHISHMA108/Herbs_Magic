const express = require("express");
const router = express.Router();
const FAQ = require('../models/faq');
const ProductFAQs = require('../models/productFaq');
const Product = require('../models/product');
const ProductDomain = require("../models/productDomain");


router.post('/api/faqs', async (req, res) => {
    try {
        const {question, answer} = req.body;
        const faqs = new FAQ({question, answer});
        const savedFaq = await faqs.save();
        // console.log(savedFaq);
        res.status(201).json({savedFaq});
    } catch(err) {
        console.error(err);
    }
});

router.get('/api/faqs', async (req, res) => {
    try {
        const faqs = await FAQ.find({});
        res.json({allFaqs: faqs});
    } catch(err) {
        console.error(err);
        res.json({message: "Internal Server Error"});
    }
})

router.post('/api/productFAQs', async(req, res) => {
    try {
        const {productName, faqs} = req.body;
        console.log(productName);
        const dbFaq = await ProductFAQs.findOne({productName: productName});
        if(dbFaq){
            ProductFAQs.updateOne({_id: dbFaq._id}, {$push: {faqs: faqs}});
            res.status(200).json({message: `Updated FAQs for ${productName}`});
        } else {
            const newFAQs = new ProductFAQs({productName, faqs: faqs});
            const savedFAQ = await newFAQs.save();    
            res.status(200).json({message: "FAQs Added Successfully!"});
        }
    } catch (err) {
        res.status(400).json({error: err});
        console.error(err);
    }
});

module.exports = router;