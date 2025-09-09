const mongoose = require("mongoose");
const AppError = require("../utils/appError.util");
const HTTP_STATUS = require("../utils/httpStatus.util");

const MONGO_URI = process.env.MONGO_URI || "";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        throw new AppError("MongoDB connection failed", HTTP_STATUS.INTERNAL_SERVER_ERROR);
        console.error("MongoDB connection failed: " + error);
        process.exit(1);
    }
};

module.exports = connectDB