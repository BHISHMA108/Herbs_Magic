async function verifyOtp(number, otp, convertPhoneNumber, OTPVerification) {
  try {
    // console.log("Verifying OTP for number:", number);
    // console.log("Verifying OTP:", otp);

    const newNumber = await convertPhoneNumber(number); // Use convertPhoneNumber here too
    // console.log("Converted number for verification:", newNumber); // Log converted number
    const otpVerification = await OTPVerification.findOne({
      phoneNumber: newNumber, // Query using standardized format
    });
    // console.log("OTP Verification Record:", otpVerification); // Log the retrieved record
    if (otpVerification && otpVerification.otp === otp.toString()) {
      const currentTime = new Date();
      const otpExpiryTime = new Date(
        otpVerification.timestamp.getTime() + 15 * 60 * 1000
      ); // 15 minutes

      if (currentTime > otpExpiryTime) {
        return { status: 400, json: { error: "OTP expired." } };
      } else {
        otpVerification.verificationStatus = true;
        otpVerification.otp = "000000";
        await otpVerification.save();
        return {
          status: 200,
          json: { message: "OTP verification successful." },
        };
      }
    } else {
      return { status: 400, json: { message: "Invalid OTP." } };
    }
  } catch (error) {
    console.error("Error verifying OTP from the database:", error);
    return {
      status: 500,
      json: { error: "Failed to verify OTP from the database." },
    };
  }
}

module.exports = verifyOtp;
