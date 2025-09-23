const { default: mongoose } = require("mongoose");

const FavoritesSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User",required: true  },
    hotels: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hotel" }],
    rooms: [{ type: mongoose.Schema.Types.ObjectId, ref: "Room" }]
}, { timestamps: true });

module.exports = new mongoose.model("Favorites", FavoritesSchema)   