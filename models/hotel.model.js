const { default: mongoose } = require("mongoose");

const HotelSchema = new mongoose.Schema({
    name: { type: String, require: true },
    address: { type: String },
    rating: { type: Number, default: 0 },
    description: String,
    rooms: [{ type: mongoose.Schema.Types.ObjectId, ref: "Room" }],
}, { timestamps: true });

module.exports = new mongoose.model("Hotel", HotelSchema)