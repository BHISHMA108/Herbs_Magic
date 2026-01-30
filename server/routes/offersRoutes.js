const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authenticateUser");
const {
  createOffer,
  updatingOffer,
  getOffers,
  getOffersById,
  deleteOffer,
} = require("./controllers/offer/offersController");
const env = require("dotenv");
env.config();
const EMAIL_ID = process.env.EMAIL;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
const nodemailer = require("nodemailer");
const {
  getAllCouponAnalytics,
  getSingleCouponAnalytics,
} = require("../controllers/analyticsController");

router.post("/api/offers/create", authenticateUser(["admin"]), createOffer);

router.post("/api/offers/update", authenticateUser(["admin"]), updatingOffer);

router.get("/api/offers/status/:status", getOffers);

router.get("/api/offers/:offerId", getOffersById);

router.post("/api/offers", authenticateUser(["admin"]), deleteOffer);

router.get("/api/coupons", getAllCouponAnalytics);

router.get("/api/coupons/:offerId", getSingleCouponAnalytics);

async function sendOrderEmail({ to, subject, htmlBody, textBody }) {
  // Declare local variables from environment
  const email_user = "herbsmagicsales@gmail.com";
  const email_password = "oreg gatz cqpc pdoa";

  // Validate essential environment variables for email
  if (!email_user || !email_password) {
    console.error(
      "FATAL ERROR: EMAIL_USER or EMAIL_APP_PASSWORD environment variables are not set for email service."
    );
    throw new Error(
      "Email service is not configured. Missing EMAIL_USER or EMAIL_APP_PASSWORD."
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: email_user,
      pass: email_password,
    },
  });

  const mailDetails = {
    from: `"Herbs Magic Orders" <${email_user}>`,
    to: to,
    subject: subject,
    text: textBody,
    html: htmlBody,
  };

  try {
    const info = await transporter.sendMail(mailDetails);
    console.log("Email sent successfully: " + info.response);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error(`Failed to send email: ${error.message}`);
  }
}

router.post("/api/placeOrder/sendMail", async (req, res) => {
  try {
    const { order, user } = req.body;

    if (!order || !user) {
      return res
        .status(400)
        .json({ message: "Order or user info missing in request." });
    }

    // Optional: validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    // Log the order for debugging
    console.log("Received order payload:", order);

    const emailHtml = `
      <div>
        Dear HerbsMagic Admin, <br /><br />
        Greetings from Herbs Magic Website!<br /><br />
        A new order has been placed. Details are as follows:<br /><br />
        <strong>Order ID:</strong> ${order.id} <br />
        <strong>Receipt:</strong> ${order.receipt} <br />
        <strong>Amount:</strong> ₹${order.amount / 100} <br />
        <strong>Status:</strong> ${order.status} <br /><br />
        Please process it at your earliest convenience.<br /><br />
        Thank you.
      </div>
    `;

    const emailText = `
      Dear HerbsMagic Admin,
      Greetings from Herbs Magic Website!
      A new order has been placed. Details are as follows:

      Order ID: ${order.id}
      Receipt: ${order.receipt}
      Amount: ₹${order.amount / 100}
      Status: ${order.status}

      Please process it at your earliest convenience.
      Thank you.
    `;

    await sendOrderEmail({
      to: user, // Dynamically use email from frontend
      subject: `New Order Placed - ${new Date().toLocaleDateString()}`,
      htmlBody: emailHtml,
      textBody: emailText,
    });

    return res.status(200).json({
      message: "Order placed and confirmation email sent successfully!",
    });
  } catch (error) {
    console.error("Error in /api/placeOrder/sendMail:", error.message);
    return res.status(500).json({
      message: "Failed to process the order.",
      error: error.message,
    });
  }
});

// router.post("/api/placeOrder/sendMail", async (req, res) => {
//     try {
//         let order = req.body;
//         console.log(req.body);
//         // Ensure order is an array before proceeding
//         if (!Array.isArray(order)) {
//             order = [order];
//         }
//         // res.json({message: "Order placed successfully"});
//         // var string = 'Order Placed for following items: ';
//         // order.map((ord) => {
//         //     string += ord.productName;
//         //     string += " ";
//         //     string += ord.cartQuantity;
//         //     string += ", ";
//         // });

//         // console.log(string);
//         // require('dotenv').config();
//         // const transporter = nodemailer.createTransport({
//         //     host: 'smtp.hostinger.com',
//         //     port: 465,
//         //     secure: true,
//         //     auth: {
//         //         user: EMAIL_ID,
//         //         pass: EMAIL_PASSWORD,
//         //     },
//         // });

//         const transporter = nodemailer.createTransport({
//             service: 'gmail',
//             auth: {
//             user: 'burner8329@gmail.com',
//             pass: 'gwjg gxiu yayt ulag',
//             },
//             secure: true,
//         });

//         const mailData = {
//             from: 'Herbs Magic',
//             to: 'harshjagtap2003@gmail.com',
//             subject: `Order Placed Successfully`,
//             text: '',
//             html: `<div>
//                 Dear HerbsMagic, <br />
//                 Greetings from Herbs Magic Website!<br />
//                 You have received a new order. You have got an order for :
//                 ${order.map((element) => {
//                     return (`<h4>${element.cartQuantity} units of ${element.productName}</h4>`);
//                 })}
//             <div/>`
//         }

//         transporter.sendMail(mailData, function (err, info) {
//             if(err)
//             console.log(err);
//             else
//             res.status(200).json({message: 'Mail Sent Successfully'});
//         });
//         res.status(200).json({message: 'Mail Sent Successfully'});
//     } catch (error) {
//         console.error(error);
//     }
// })

module.exports = router;

// Dear HerbsMagic,

// Greetings from Flipkart Marketplace!

// You have received a new order with ORDER ID OD330383067126259100. You have got an order for 1 units of Herbs magic Charcoal Cooling |Oil Free Skin|Refreshing|Ayurvedic|SLS & Paraben free Face Wash bearing SKU ID 034.

// You need to pack the order and keep it Ready To Dispatch before Feb 7, 2024 4:00:00 PM in order to avoid SLA breach which impacts your rating and future performance.

// If you won’t be able to fulfill the order in the next 3-4 days, please cancel the order. However, please note that if you cancel an order:

// You bear the cancellation charges.
// Your product is considered out of stock.
// You are not allowed to sell the product for 7 days.
// Your seller rating and performance on Flipkart Marketplace get affected.
// Please click here to view the order.

// Learn more about Order Management.

// If you have any questions, please email Seller Support at ss@flipkart.com or call on 0124-4319362.

// Thank you

//6678189570a43985c604208a
//6678189570a43985c604208a
