const { default: mongoose } = require("mongoose");

const ReviewSchema = new mongoose.Schema({
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    rating: Number, // 1 to 5
    comment: String,
    createdAt: Date
}, { timestamps: true });

module.exports = new mongoose.model("Review", ReviewSchema)   