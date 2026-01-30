const mongoose = require('mongoose');

const tickerTapeSchema = new mongoose.Schema({
    name: {
        type: String
    }
});
const TickerTape = mongoose.model('TickerTape', tickerTapeSchema);
module.exports = TickerTape;