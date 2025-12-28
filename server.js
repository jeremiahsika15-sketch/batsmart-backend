import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

// Endpoint to trigger MPesa payment
app.post("/pay", async (req, res) => {
  const { phone, amount } = req.body;

  if (!phone || !amount) return res.status(400).send("Phone and amount required");

  try {
    // Call your MPesa API here
    // Example placeholder
    // You will need Consumer Key/Secret, Shortcode, and Callback URL
    console.log(`Trigger payment of ${amount} for ${phone}`);
    
    // Return success to frontend
    res.json({ message: `Payment request sent to ${phone} for Ksh ${amount}` });
  } catch (err) {
    console.error(err);
    res.status(500).send("Payment failed");
  }
});

// Endpoint for MPesa callback
app.post("/callback", (req, res) => {
  console.log("MPesa Callback received:", req.body);
  // Here you can update Supabase VIP table if payment is successful
  res.status(200).send("Callback received");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
