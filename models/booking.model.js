const { default: mongoose } = require("mongoose");

const BookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel" },
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    checkIn: Date,
    checkOut: Date,
    totalPrice: Number,
    status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
    createdAt: Date
}, { timestamps: true });

module.exports = new mongoose.model("Booking", BookingSchema)