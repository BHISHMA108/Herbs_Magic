const getTrackingUrl = (trackingId, courierPartner) => {

    const urlEnds = {
        "ShipRocket": `https://shiprocket.co/tracking/${trackingId}`,

        "Xpressbees": `https://www.xpressbees.com/shipment/tracking?awbNo=${trackingId}`,
        // "Delhivery" : "delhivery",
        // "Ekart" : "ekart",
        // "Ecom Express" : 'ecom-express',
        // "BlueDart" : "bluedart"
    };

    const cp = urlEnds[courierPartner];

    return urlEnds[courierPartner];
};

module.exports = getTrackingUrl;
