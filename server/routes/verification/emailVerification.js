const mongoose = require('mongoose');
const env = require("dotenv");
env.config();
const express = require('express');
const router = express.Router();
const EMAIL_ID = process.env.EMAIL;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
const crypto = require("crypto")
const nodemailer = require('nodemailer')

const Email = require('../../models/verification/email');
// Generate random OTP
function generateOTP() {
    return crypto.randomInt(100000, 999999);
}
// Send OTP to the provided email address
router.post('/api/sendEmailOTP', async (req, res) => {
    const { email } = req.body;
    try {
        // Check if the email is already present in the database
        const existingEmail = await Email.findOne({ email });
        const otp = generateOTP();
        if (existingEmail) {
            // Update the timestamp and otp if the email exists
            existingEmail.otp = otp;
            existingEmail.timestamp = Date.now();
            await existingEmail.save();
        } else {
            // Generate OTP and save email in the database
            const newEmail = new Email({ email, otp });
            await newEmail.save();
        }
        // Sending OTP via email


        const transporter = nodemailer.createTransport({
            host: 'smtp.hostinger.com',
            port: 465,
            secure: true,
            auth: {
                user: EMAIL_ID,
                pass: EMAIL_PASSWORD,
            },
        });
        const mailOptions = {
            from: EMAIL_ID,
            to: email,
            subject: 'OTP Verification',
            // html: `🌿 Welcome to Herbs Magic 🌿 <br />
            // <br />
            // <b><u>${otp}</b></u> is your OTP verification code.<br />
            // Do not share it with anyone.<br />
            // <br />
            // Thank you for choosing Herbs Magic for your natural beauty and personal care needs! 🌱
            // `
            html: `Dear Herbs Magic user,<br />
            <br />
Your Herbs Magic Account One Time PIN (OTP) is: <b><u>${otp}</b></u><br />
<br />  
Do not disclose this OTP to anyone by any means. This OTP is valid upto 10 Minutes only.<br />`
          };
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email:', error);
                res.status(500).json({ error: 'Failed to send OTP via email.' });
            } else {
                res.json({ message: 'OTP sent via email.' });
            }
        });
    } catch (error) {
        console.error('Error storing email and OTP in the database:', error);
        res.status(500).json({ error: 'Failed to store email and OTP in the database.' });
    }
});

// Verify the OTP for the provided email address
router.post('/api/verifyEmailOTP', async (req, res) => {
    const { email, otp } = req.body;
    try {
      // Find the email document in the database
      const emailDocument = await Email.findOne({ email });
      if (emailDocument && emailDocument.otp == otp) {
        // Check if the OTP is still valid (within 15 minutes)
        const currentTime = new Date();
        const otpExpiryTime = new Date(emailDocument.timestamp.getTime() + 15 * 60 * 1000); // 15 minutes
  
        if (currentTime > otpExpiryTime) {
          res.status(400).json({ error: 'OTP expired.' });
        } else {
          // Update the verification status and set OTP to '000000        emailDocument.verification_status = true;
          emailDocument.otp = '000000';
          await emailDocument.save();
          res.json({ message: 'OTP verification successful.' });
        }
      } else {
        res.status(400).json({ error: 'Invalid OTP.' });
      }
    } catch (error) {
      console.error('Error verifying OTP from the database:', error);
      res.status(500).json({ error: 'Failed to verify OTP from the database.' });
    }
  });


module.exports = router