const express = require("express");
const router = express.Router();

const { generateOTP, verifyOTP } = require("./otpStore");
const { readDB, writeDB } = require("./db");

router.post("/register", (req, res) => {
  const { email, password, phone } = req.body;
  const db = readDB();

  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ error: "User exists" });
  }

  const user = { id: Date.now(), email, password, phone };
  db.users.push(user);
  writeDB(db);

  res.json({ success: true });
});

router.post("/login-email", (req, res) => {
  const { email, password } = req.body;
  const db = readDB();

  const user = db.users.find(u => u.email === email && u.password === password);

  if (user) return res.json({ success: true });

  res.status(401).json({ success: false });
});

router.post("/send-otp", (req, res) => {
  const { phone } = req.body;
  generateOTP(phone);
  res.json({ message: "OTP sent (check terminal)" });
});

router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;
  const db = readDB();

  const user = db.users.find(u => u.phone === phone);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (verifyOTP(phone, otp)) return res.json({ success: true });

  res.status(401).json({ success: false });
});

module.exports = router;
