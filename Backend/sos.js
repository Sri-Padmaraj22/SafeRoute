// server/sos.js
import express from "express";
import twilio from "twilio";
import dotenv from 'dotenv'
const router = express.Router();
dotenv.config();
// Twilio config
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_KEY ;
const twilioNumber = process.env.TWILIO_PHONE; // Your Twilio number
const emergencyNumber = "+919344469009"; // Emergency contact
const client = twilio(accountSid, authToken);

router.post("/", async (req, res) => {
  const { lat, lng, userId } = req.body;

  if (!lat || !lng || !userId) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }

  try {
    // Make a call
    await client.calls.create({
      twiml: `<Response><Say voice="alice">⚠ SOS! User ${userId} may be in danger. Last known location: ${lat}, ${lng}</Say></Response>`,
      to: emergencyNumber,
      from: twilioNumber,
    });

    // Send SMS with Google Maps link
    await client.messages.create({
      body: `⚠ SOS! User ${userId} may be in danger. Location: https://www.google.com/maps?q=${lat},${lng}`,
      from: twilioNumber,
      to: emergencyNumber,
    });

    res.status(200).json({ success: true, message: "SOS triggered successfully" });
  } catch (err) {
    console.error("Twilio error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;