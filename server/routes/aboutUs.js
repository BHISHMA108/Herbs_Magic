const express = require("express");
const router = express.Router();
const ABOUTUS = require('../models/aboutUs');
const authenticateUser = require("../middleware/authenticateUser");
// router.get('')

router.post('/api/aboutUs',authenticateUser(["admin"]), async (req, res) => {
    try {
     banner=req.body.banner;
        const {name,heading,description,review} = req.body.data;
        const aboutUs = new ABOUTUS({name,heading,description,review,banner});
        const savedaboutUs = await aboutUs.save();
        // console.log(savedFaq);
        res.status(201).json({savedaboutUs});
    } catch(err) {
        console.error(err);
    }
});


router.get('/api/aboutUs', async (req, res) => {
    try {
        const aboutUs = await ABOUTUS.find({});
        var avg = 0;
        for (let index = 0; index < aboutUs.length; index++) {
            avg = avg + aboutUs[index].review;
        }
        avg = avg/aboutUs.length;
        res.json({avgReview: avg, allaboutUs: aboutUs});
    } catch(err) {
        console.error(err);
        res.json({message: "Internal Server Error"});
    }
})

router.delete('/api/deleteaboutUs/:_id',authenticateUser(["admin"]), async (req, res) => 
{     try {
    const {_id} = req.params;
    await ABOUTUS.findByIdAndDelete(_id);
    res.status(200).json({ message: "Record deleted successfully" });
    } catch(err) {
        console.error(err);
        res.json({message: "Internal Server Error"});
    }
})

module.exports = router;