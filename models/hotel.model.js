const { default: mongoose } = require("mongoose");

const HotelSchema = new mongoose.Schema({
    name: { type: String, require: true },
    address: { type: String },
    rating: { type: Number, default: 0 },
    description: String,
    amenities: [String], // wifi, pool, parking
    rooms: [{ type: mongoose.Schema.Types.ObjectId, ref: "Room" }],
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

module.exports = new mongoose.model("Hotel", HotelSchema)