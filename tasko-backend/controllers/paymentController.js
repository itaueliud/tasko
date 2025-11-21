const axios = require("axios");

exports.initiatePayment = async (req, res) => {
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
    TransactionDesc: "Task Payment"
  };
  const response = await axios.post(process.env.MPESA_URL, payload, {
    headers: { Authorization: `Bearer ${token}` }
  });
  res.json(response.data);
};
