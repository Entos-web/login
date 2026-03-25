const otpStore = {};

function generateOTP(phone) {
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[phone] = otp;
  console.log("OTP for", phone, "is", otp);
}

function verifyOTP(phone, otp) {
  return otpStore[phone] == otp;
}

module.exports = { generateOTP, verifyOTP };
