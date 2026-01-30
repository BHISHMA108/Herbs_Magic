const express = require('express');
const router = express.Router();
const Ticker = require('../models/tickerTape');


router.post('/api/addTickerData', async (req, res) => {
    const statements = req.body;
    statements.forEach(async (element) => {
        // console.log(element);
        const newStatement = new Ticker({name: element});
        const savedData = await newStatement.save();
    });

    res.status(200).json({message: "Ticker Created Successfully"});
})

router.get('/api/getAllStatements', async (req, res) => {
    try {
        const tickers = await Ticker.find({});
        res.status(200).json({message: "Tickers Fetched Successfully", statements: tickers})
    } catch (err) {
        console.error(err)
    }
})

module.exports = router;