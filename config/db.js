const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load .env variables
dotenv.config();

exports.DBconn = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log("✅ MongoDB connected successfully");
    } catch (err) {
        console.log("❌ MongoDB connection failed:", err.message);
        process.exit(1); // Stop the server if DB fails to connect
    }
};
