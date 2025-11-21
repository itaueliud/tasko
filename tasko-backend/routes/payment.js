// routes/payments.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

// Utility functions (you can move these to a separate file later)
function getTimestamp() {
  const date = new Date();
  return date.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
}

function generatePassword() {
  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const timestamp = getTimestamp();
  const buffer = Buffer.from(shortcode + passkey + timestamp);
  return buffer.toString("base64");
}

async function getMpesaToken() {
  const response = await axios.get(process.env.MPESA_AUTH_URL, {
    auth: {
      username: process.env.MPESA_CONSUMER_KEY,
      password: process.env.MPESA_CONSUMER_SECRET,
    },
  });
  return response.data.access_token;
}

// Route to initiate payment
router.post("/initiate", async (req, res) => {
  try {
    const { phone, amount } = req.body;
    const token = await getMpesaToken();
    const payload = {
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: generatePassword(),
      Timestamp: getTimestamp(),
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: process.env.MPESA_SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: process.env.MPESA_CALLBACK,
      AccountReference: "Tasko",
      TransactionDesc: "Task Payment",
    };

    const response = await axios.post(process.env.MPESA_URL, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });

    res.json(response.data);
  } catch (err) {
    console.error("M-Pesa error:", err.message);
    res.status(500).json({ error: "Failed to initiate payment" });
  }
});

module.exports = router;