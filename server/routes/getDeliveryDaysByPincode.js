// Use require at the top
const fetch = require("node-fetch");
const { URLSearchParams } = require("url"); // Needed for URLSearchParams if not global

// Use environment variables for credentials!
// Load them using a library like 'dotenv' if running locally
const SHIPROCKET_EMAIL =
  process.env.SHIPROCKET_EMAIL || "contact.onkar15@gmail.com"; // Replace with env var ideally
const SHIPROCKET_PASSWORD = process.env.SHIPROCKET_PASSWORD || "#Onkar@19"; // Replace with env var ideally

let SHIP_ROCKET_TOKEN = null; // Initialize as null
const intervalInDays = 9;
const intervalInMilliseconds = intervalInDays * 24 * 60 * 60 * 1000;

// Use async/await for better readability and error handling
async function updateShipRocketToken() {
  const url = "https://apiv2.shiprocket.in/v1/external/auth/login";
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: SHIPROCKET_EMAIL,
      password: SHIPROCKET_PASSWORD,
    }),
    // Optionally add a timeout (e.g., 30 seconds)
    // timeout: 30000
  };

  console.log(`Attempting to fetch Shiprocket token from ${url}...`);
  try {
    const response = await fetch(url, options);

    // Check for non-OK HTTP status codes (4xx, 5xx)
    if (!response.ok) {
      const errorBody = await response.text(); // Get error details if possible
      console.error(
        `Shiprocket login API Error: ${response.status} ${response.statusText}`,
        errorBody
      );
      // Decide how to handle: maybe clear the token, maybe retry later?
      SHIP_ROCKET_TOKEN = null; // Clear token on auth failure
      return; // Stop execution for this attempt
    }

    const result = await response.json();

    if (result && result.token) {
      SHIP_ROCKET_TOKEN = result.token;
      console.log("Successfully Updated Ship Rocket Authorization Token.");
      // console.log("Token:", SHIP_ROCKET_TOKEN); // Optionally log token for debugging
    } else {
      console.error(
        "Shiprocket login response did not contain a token:",
        result
      );
      SHIP_ROCKET_TOKEN = null; // Clear token if response format is unexpected
    }
  } catch (error) {
    // Catch network errors (like ETIMEDOUT) or JSON parsing errors
    console.error("Error updating Shiprocket token:", error.message);
    // Log specifics for timeout
    if (error.code === "ETIMEDOUT") {
      console.error("The request to Shiprocket timed out.");
    }
    // Log the full error if needed for more details
    // console.error(error);

    // Decide if you want to clear the token on network failure
    // SHIP_ROCKET_TOKEN = null; // Optional: Clear token on any fetch failure
  }
}

// --- Run Token Update ---
// Run once immediately (handle potential async nature if needed at app start)
updateShipRocketToken();
// Set interval to run periodically
setInterval(updateShipRocketToken, intervalInMilliseconds);

// --- Delivery Days Function ---
const getDeliveryDaysByPincode = async (pincode) => {
  // **Important Check:** Ensure token exists before making the call
  if (!SHIP_ROCKET_TOKEN) {
    console.error(
      "Cannot get delivery days: Shiprocket token is not available."
    );
    // Return a specific value or throw an error to indicate the problem
    return null; // Or: throw new Error("Shiprocket token unavailable");
  }

  function getMaxEstimatedDeliveryDays(apiResponse) {
    // Add checks for valid response structure
    if (
      !apiResponse ||
      !apiResponse.data ||
      !apiResponse.data.available_courier_companies ||
      apiResponse.data.available_courier_companies.length === 0
    ) {
      console.warn(
        "No available courier companies found in Shiprocket response or invalid format."
      );
      return null; // Indicate no data found
    }
    const courierCompanies = apiResponse.data.available_courier_companies;
    // Filter out potential non-numeric values before finding max
    const validDays = courierCompanies
      .map((company) => parseInt(company.estimated_delivery_days))
      .filter((days) => !isNaN(days));

    if (validDays.length === 0) {
      console.warn(
        "Could not parse valid estimated delivery days from Shiprocket response."
      );
      return null;
    }

    let maxDeliveryDays = Math.max(...validDays);
    maxDeliveryDays += 2; // Your buffer logic
    return maxDeliveryDays;
  }

  const url = `https://apiv2.shiprocket.in/v1/external/courier/serviceability/`;
  const params = new URLSearchParams({
    pickup_postcode: 431714, // Consider making this configurable/env variable
    delivery_postcode: pincode,
    weight: "0.5",
    cod: 0, // Use number 0 directly unless API requires string "0"
  });

  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SHIP_ROCKET_TOKEN}`,
    },
    redirect: "follow",
    // Optionally add a timeout here too
    // timeout: 20000 // 20 seconds
  };

  try {
    const response = await fetch(`${url}?${params.toString()}`, requestOptions);

    if (!response.ok) {
      // Handle specific errors like 401 Unauthorized (token expired/invalid?)
      if (response.status === 401) {
        console.error(
          "Shiprocket serviceability API Error: 401 Unauthorized. Token might be invalid or expired."
        );
        // Optionally trigger an immediate token refresh attempt here
        // updateShipRocketToken();
      } else {
        const errorBody = await response.text();
        console.error(
          `Shiprocket serviceability API Error: ${response.status} ${response.statusText}`,
          errorBody
        );
      }
      return null; // Indicate failure
    }

    const result = await response.json();

    // Check if serviceability check itself was successful within the API response
    if (
      result.status !== 200 ||
      !result.data ||
      result.data.serviceability_status !== 1
    ) {
      console.warn(
        `Pincode ${pincode} might not be serviceable or API returned unexpected status.`,
        result.data || result
      );
      return null; // Not serviceable or unexpected API data status
    }

    const maxDeliveryDays = getMaxEstimatedDeliveryDays(result);

    if (maxDeliveryDays === null) {
      return null; // Indicate days couldn't be calculated
    }

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + maxDeliveryDays);
    return deliveryDate; // Return the calculated date
  } catch (error) {
    console.error(
      "Error fetching delivery days from Shiprocket:",
      error.message
    );
    if (error.code === "ETIMEDOUT") {
      console.error("The request to Shiprocket serviceability API timed out.");
    }
    // Log the full error if needed
    // console.error(error);
    return null; // Indicate failure on fetch error
  }
};

module.exports = getDeliveryDaysByPincode;
