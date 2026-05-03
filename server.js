const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;


// middleware
app.use(cors());
app.use(bodyParser.json());

// GET /message
app.get("/message", (req, res) => {
  res.json({ message: "Welcome to the backend API 🚀" });
});

// POST /submit
app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  res.json({
    success: true,
    message: `Data received for ${name} (${email})`,
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});