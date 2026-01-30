const { isRequiredFieldsPresent, saveOffer, saveImage, updateOffer, getOfferByStatus } = require("./offerServices")
const Offer = require("../../../models/offers");
const logGetOffer = require("../User/logsController/logGetOffer");


const createOffer = async (req, res) => {
  const body = req.body;
  const fields = isRequiredFieldsPresent(body);
  if (!fields) {
    res.status(422).json({ message: "All Fields Are necessary" });
  } else {
    let appProducts = [];
    body.applicableProducts.map((product) => {
      if (product.length > 0) {
        appProducts.push(product);
      }
    });

    try {
      let savedImage = await saveImage(body.bannerImage, body.couponTitle);

      // ✅ If saveImage returns a string, parse it
      if (typeof savedImage === "string") {
        savedImage = JSON.parse(savedImage);
      }

      console.log(savedImage);

      if (savedImage.success) {
        body.couponID = body.couponTitle;
        body.applicableProducts = appProducts;
        body.bannerImage = savedImage._id;

        let save = await saveOffer(body);

        if (typeof save === "string") {
          save = JSON.parse(save);
        }

        console.log(save);
        if (save) {
          res.status(200).json({ message: "Coupon Added", data: save.saved });
        }
      } else {
        // ✅ Handle duplicate image error
        if (savedImage?.error?.code === 11000) {
          return res
            .status(409)
            .json({ error: "Coupon name already exists" });
        }
        res.status(500).json({ error: "Internal Server Error" });
      }
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({ message: "Coupon name already exists" });
      }
      console.error(error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
};


const updatingOffer = async(req,res)=>{
  const body = req.body;
  let update = await updateOffer(body);
  update = await JSON.parse(update);
      if (update.success) {
        res.status(200).json({ message: "Coupon Added", data: update.saved });
      }else {
      res.status(500).json({ error: "Internal Server Error" })
    }
}

const getOffers = async(req,res)=>{
  let update = await getOfferByStatus(req.params.status);
  update = await JSON.parse(update);
  if (update.success) {
    res.status(200).json({ message: "Coupon Added", data: update.saved });
  }else {
  res.status(500).json({ error: "Internal Server Error" })
}
}


const getOffersById = async (req, res) => {

  const couponID = req.params.offerId;
  
  await Offer.findOneAndUpdate({couponID},{ new: true }).populate("applicableProducts", "productName productID mrpPrice gst sellingPrice offerPrice image genderTarget productDomain rating _id couponID")
  
  .then(offer => {
    if (!offer) {
      return res.status(404).json({ error: `Product with ID ${productID} not found` });
    };
    res.json(offer);
    logGetOffer(couponID);
  }).catch(err => {
    return res.status(500).json({ error: "Internal server error" });
  });

}

const deleteOffer = async (req, res) => {
  try {
    const {_id} = req.body;
    await Offer.findByIdAndDelete(_id);
    res.status(200).json({ message: "Offer deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { createOffer, updatingOffer, getOffers, getOffersById, deleteOffer }