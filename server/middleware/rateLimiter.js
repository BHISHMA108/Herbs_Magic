const rateLimit = require("express-rate-limit")
const rateLimiter = rateLimit({
    max:5,
    windowMs:60*60*1000,
    message:"Too many requests from this IP address, please try after one Hour"
});
module.exports = rateLimiter;