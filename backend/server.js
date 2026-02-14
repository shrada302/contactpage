const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "biralo",
  database: "contact",
  port: 3307,
});

db.connect((err) => {
  if (err) console.error("DB Connection Error: ", err.message);
  else console.log("MySQL Connected to 'contact' database");
});

// --- EMAIL CONFIGURATION ---
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "shradaadhi123@gmail.com", 
    // IMPORTANT: Replace the line below with a 16-character App Password
    pass: "Army1@gmail.com", 
  },
  tls: {
    rejectUnauthorized: false // Helps bypass local security blocks
  }
});

app.post("/visitors", (req, res) => {
  const { fullname, email, messageType, message, mobile } = req.body;

  if (!fullname || !mobile) {
    return res.status(400).json({ error: "Fullname and Mobile are required" });
  }

  const q = "INSERT INTO visitors (fullname, email, messageType, message, mobile) VALUES (?, ?, ?, ?, ?)";
  
  db.query(q, [fullname, email, messageType, message, mobile], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database insertion failed" });
    }

    const mailOptions = {
      from: "shradaadhi123@gmail.com",
      to: "shradaadhi123@gmail.com", 
      subject: `New Website Contact: ${fullname}`,
      text: `Name: ${fullname}\nEmail: ${email}\nMobile: ${mobile}\nType: ${messageType}\nMessage: ${message}`,
    };

    transporter.sendMail(mailOptions, (mailErr, info) => {
      if (mailErr) {
        console.log("Email Error:", mailErr.message);
        return res.status(200).json({ message: "Saved to DB, but Email failed." });
      }
      res.status(200).json({ message: "Success! Saved and Email sent." });
    });
  });
});

app.listen(3001, () => console.log(`Server running on port 3001`));