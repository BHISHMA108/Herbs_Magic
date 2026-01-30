let SHIP_ROCKET_TOKEN;
const intervalInDays = 9;
const intervalInMilliseconds = intervalInDays * 24 * 60 * 60 * 1000;

function updateShipRocketToken() {
    const myHeaders = {
        "Content-Type": "application/json"
    };

    console.log("Attempting to fetch Shiprocket token from https://apiv2.shiprocket.in/v1/external/auth/login...");

    fetch("https://apiv2.shiprocket.in/v1/external/auth/login", {
        method: 'POST',
        headers: myHeaders,
        body: JSON.stringify({
            "email": "contact.onkar15@gmail.com",
            "password": "#Onkar@19"
        })
    })
    .then((response) => response.json())
    .then((result) => {
        if (result.token) {
            SHIP_ROCKET_TOKEN = result.token;
            console.log("✅ Generated New Ship Rocket Authorization Token");
        } else {
            console.error("❌ Failed to get token:", result);
        }
    })
    .catch((error) => {
        console.error("❌ Error updating Shiprocket token:", error);
    });
}

updateShipRocketToken();
setInterval(updateShipRocketToken, intervalInMilliseconds);

const getDeliveryDaysByPincode = async (pincode) => {
    if (!SHIP_ROCKET_TOKEN) {
        console.warn("⚠️ Shiprocket token not available yet.");
        return null;
    }

    const deliveryDate = new Date();

    function getMaxEstimatedDeliveryDays(apiResponse) {
        const courierCompanies = apiResponse.data.available_courier_companies;
        let maxDeliveryDays = Math.max(...courierCompanies.map(company => parseInt(company.estimated_delivery_days)));
        return maxDeliveryDays + 2;
    }

    const myHeaders = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SHIP_ROCKET_TOKEN}`
    };

    const rawParams = {
        pickup_postcode: 431714,
        delivery_postcode: pincode,
        weight: "0.5",
        cod: 0
    };

    const params = new URLSearchParams(rawParams).toString();
    const url = `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: myHeaders,
            redirect: 'follow'
        });

        const result = await response.json();
        const maxDeliveryDays = getMaxEstimatedDeliveryDays(result);
        deliveryDate.setDate(deliveryDate.getDate() + maxDeliveryDays);
        return deliveryDate;
    } catch (error) {
        console.log('❌ Error fetching delivery estimate:', error);
        return null;
    }
};

export default getDeliveryDaysByPincode;
