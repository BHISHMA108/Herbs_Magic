const env = require('dotenv');
env.config()
const Sale = require("../../models/sales")
const TRACKING_KEY = process.env.TRACKING_MORE_KEY
const fetch = require("node-fetch");

const periodicStatusCheck = async () => {
    try {
        const sales = await Sale.find({ orderStatus: "Placed" });
        sales.map(ite => {
            fetch(`https://api.trackingmore.com/v4/trackings/get?tracking_numbers=${ite.deliveryId}`, {
                method: 'GET',
                headers: {
                    "Tracking-Api-Key": `${TRACKING_KEY}`
                }
            }).then(response => response.json()).then(re=>{
                if (re.data[0].delivery_status == "delivered") {
                    Sale.findByIdAndUpdate(ite._id, {
                        orderStatus: "Delivered"
                    },{new:true})
                }
            }).catch(error => {
                console.log('error', error)
            });
        })
    } catch (error) {
        console.error({ error: error });
    }
}
const delayInMilliseconds = 10 * 1000;
setInterval(periodicStatusCheck, delayInMilliseconds);
module.exports = periodicStatusCheck