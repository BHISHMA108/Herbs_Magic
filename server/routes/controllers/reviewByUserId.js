const Review = require("../../models/review");

const getReviewsByUserId = async (req, res) => {
    try {
        const userId = req.body.userID;
        // console.log(userID);
        const reviews = await Review.find({ 'reviews.user_id': userId });
        return res.status(200).json({status:"success",reviews:reviews})
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return res.status(500).json({status:"error",msg:"Error fetching reviews"})

    }
}

module.exports = getReviewsByUserId;