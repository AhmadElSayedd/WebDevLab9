const mongoose = require("mongoose");

const DB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/coursedb";

// Database connection
const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log("✓ MongoDB connected successfully");
    } catch (error) {
        console.error("✗ Database connection failed:", error.message);
        process.exit(1);
    }
};

connectDB();

module.exports = mongoose;
