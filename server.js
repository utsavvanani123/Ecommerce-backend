// Import required packages
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { DBconn } = require("./config/db");
const authroutes = require("./routes/user");
// Initialize express app
const app = express();

// Load environment variables from .env file
dotenv.config();

// Define port (from .env or default)
const PORT = process.env.PORT || 8001;

// Middlewares
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Parse incoming JSON requests
DBconn();
// Test route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

app.use("/api/auth", authroutes);
// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
