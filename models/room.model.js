const { default: mongoose } = require("mongoose");

const RoomSchema = new mongoose.Schema({
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    number: { type: String, required: true },   // e.g. 101, A-203
    images: [String],
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    equipments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Equipment" }],
    price: { type: Number, required: true },    // room price per night
    capacity: { type: Number, default: 1 },     // how many guests can stay
    available: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = new mongoose.model("Room", RoomSchema)