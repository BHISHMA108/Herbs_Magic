const Offer = require("../../../models/offers")
const Image = require("../../../models/image")
const saveImage = async (img, imgTitle) => {
    try {
        const newImg = new Image({
            imageId: imgTitle,
            productName: "Offer",
            imageData: img
        });

        const saved = await newImg.save();

        const resp = await JSON.stringify({ success: true, saved: saved });
        return resp;
    } catch (err) {
        const resp = await JSON.stringify({ success: false, error: err });
        return resp;
    }
}

const isRequiredFieldsPresent = (offerDocument) => {
    const requiredFields = ["couponTitle", "schedule", "discountData", "setBudget", "couponStatus"];
    for (const field of requiredFields) {
        if (!offerDocument[field]) {
            return false;
        }
    }
    return true;
};

const saveOffer = async (ofr) => {
    try {
        const newOffer = new Offer(ofr);
        const saved = await newOffer.save();
        const successResponse = JSON.stringify({ success: true, saved });
        console.log(successResponse);
        return successResponse;
    } catch (err) {
        const errorResponse = JSON.stringify({ success: false, error: err });
        return errorResponse;
    }
};


const updateOffer = async (body)=>{
    try{
       const upd = await Offer.findByIdAndUpdate(body._id,body);
       const successResponse = JSON.stringify({ success: true, saved:upd });
       return successResponse;
    }catch(err){
        const errorResponse = JSON.stringify({ success: false, error: err });
        return errorResponse;
    }
}

const getOfferByStatus = async(status)=>{
    try{
        const offer = await Offer.find({});
        const successResponse = JSON.stringify({ success: true, saved:offer });
        return successResponse;
    }catch(err){
        const errorResponse = JSON.stringify({ success: false, error: err });
        return errorResponse;
    }
}


module.exports = { isRequiredFieldsPresent, saveOffer, saveImage, updateOffer, getOfferByStatus };