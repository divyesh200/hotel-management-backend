const Favorites = require("../models/favorites.model")

class FavoritesService {
    async getUserFavorites(userId) {
        return Favorites.findOne({ user: userId })
            .populate("hotels", "name location")
            .populate("rooms", "name category price");
    }
    async addHotelToFavorites(userId, hotelId) {
        return Favorites.findOneAndUpdate(
            { user: userId },
            { $addToSet: { hotels: hotelId } }, // prevent duplicates
            { new: true, upsert: true }
        )
    }
    async addRoomToFavorites(userId, roomId) {
        return Favorites.findOneAndUpdate(
            { user: userId },
            { $addToSet: { rooms: roomId } },
            { new: true, upsert: true }
        );
    }
    async removeHotelFromFavorites(userId, hotelId) {
        return Favorites.findOneAndUpdate(
            { user: userId },
            { $pull: { hotels: hotelId } },
            { new: true }
        );
    }

    async removeRoomFromFavorites(userId, roomId) {
        return Favorites.findOneAndUpdate(
            { user: userId },
            { $pull: { rooms: roomId } },
            { new: true }
        );
    }
}

const favoritesService = new FavoritesService();
module.exports = favoritesService