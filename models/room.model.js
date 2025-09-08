const { default: mongoose } = require("mongoose");

const RoomSchema = new mongoose.Schema({
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel", required: true }, // each room belongs to a hotel
    number: { type: String, required: true },   // e.g. 101, A-203
    type: { type: String, required: true },     // e.g. Single, Double, Suite
    price: { type: Number, required: true },    // room price per night
    capacity: { type: Number, default: 1 },     // how many guests can stay
    available: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = new mongoose.model("Room", RoomSchema)