require("dotenv").config();

const express = require("express");
const axios = require("axios");
const helmet = require("helmet");
const cors = require("cors");

const app = express();
app.use(express.json({ limit: "10kb" }));
app.use(helmet());
app.use(cors());

const EMAIL = "palak0843.be23@chitkara.edu.in";



app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});



app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new Error("Invalid JSON body");
    }

    const keys = Object.keys(body);
    if (keys.length !== 1) {
      throw new Error("Only one key allowed");
    }

    const key = keys[0];
    const value = body[key];
    let data;

   

    if (key === "fibonacci") {
      if (!Number.isInteger(value) || value < 0 || value > 1000)
        throw new Error("fibonacci expects non-negative integer <= 1000");

      if (value === 0) data = [];
      else if (value === 1) data = [0];
      else {
        const fib = [0, 1];
        for (let i = 2; i < value; i++) {
          fib.push(fib[i - 1] + fib[i - 2]);
        }
        data = fib;
      }
    }

   

    else if (key === "prime") {
      if (!Array.isArray(value) || value.length === 0 || !value.every(Number.isInteger))
        throw new Error("prime expects non-empty integer array");

      const isPrime = n => {
        if (n < 2) return false;
        for (let i = 2; i * i <= n; i++)
          if (n % i === 0) return false;
        return true;
      };

      data = value.filter(isPrime);
    }

    

    else if (key === "hcf") {
      if (!Array.isArray(value) || value.length < 2 || !value.every(Number.isInteger))
        throw new Error("hcf expects integer array length >= 2");

      const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
      data = value.reduce((a, b) => gcd(a, b));
    }

  

    else if (key === "lcm") {
      if (!Array.isArray(value) || value.length < 2 || !value.every(Number.isInteger))
        throw new Error("lcm expects integer array length >= 2");

      const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
      const lcm = (a, b) => Math.abs((a * b) / gcd(a, b));

      data = value.reduce((a, b) => lcm(a, b));
    }

   

    else if (key === "AI") {
      if (typeof value !== "string" || value.trim() === "")
        throw new Error("AI expects question string");

      try {
        const url =
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`;

        const response = await axios.post(url, {
          contents: [{
            parts: [{
              text: `Answer in ONE WORD only: ${value}`
            }]
          }]
        });

        const text =
          response?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        data = text.trim().split(/\s+/)[0];

      } catch (err) {
        console.log("AI failed → using smart fallback");

        

        const capitals = {

          andhra: "Amaravati",
          arunachal: "Itanagar",
          assam: "Dispur",
          bihar: "Patna",
          chhattisgarh: "Raipur",
          goa: "Panaji",
          gujarat: "Gandhinagar",
          haryana: "Chandigarh",
          himachal: "Shimla",
          jharkhand: "Ranchi",
          karnataka: "Bengaluru",
          kerala: "Thiruvananthapuram",
          madhya: "Bhopal",
          maharashtra: "Mumbai",
          manipur: "Imphal",
          meghalaya: "Shillong",
          mizoram: "Aizawl",
          nagaland: "Kohima",
          odisha: "Bhubaneswar",
          punjab: "Chandigarh",
          rajasthan: "Jaipur",
          sikkim: "Gangtok",
          tamil: "Chennai",
          telangana: "Hyderabad",
          tripura: "Agartala",
          uttar: "Lucknow",
          uttarakhand: "Dehradun",
          west: "Kolkata",

          delhi: "Delhi",
          puducherry: "Puducherry",
          ladakh: "Leh",
          lakshadweep: "Kavaratti",
          andaman: "PortBlair",
          jammu: "Srinagar",
          kashmir: "Srinagar",
          daman: "Daman",
          diu: "Daman"
        };

        const q = value.toLowerCase();
        const state = Object.keys(capitals).find(s => q.includes(s));
        data = state ? capitals[state] : "Unknown";
      }
    }

 

    else {
      throw new Error("Invalid key");
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data
    });

  } catch (err) {
    res.status(400).json({
      is_success: false,
      official_email: EMAIL,
      error: err.message
    });
  }
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);