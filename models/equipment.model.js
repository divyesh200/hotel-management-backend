const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    icon: { type: String }, // optional for frontend UI
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

module.exports = mongoose.model("Equipment", equipmentSchema);
