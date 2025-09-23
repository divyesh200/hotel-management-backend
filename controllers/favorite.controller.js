const services = require("../services/favorites.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const createResponse = require("../utils/response.util");

class FavoriteController {
    async getMyFavorites(req, res, next) {
        try {
            const favorites = await services.getUserFavorites(req.user.id);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.FAVORITE.FETCH_SUCCESS,
                payload: favorites
            });
        } catch (error) {
            console.log("Get My Favorites ERROR >>> ", error);
            next(error);
        }
    }

    async addHotelToFavorites(req, res, next) {
        try {
            const favorites = await services.addHotelToFavorites(req.user.id, req.params.hotelId);
            return createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: "Hotel added to favorites",
                payload: favorites
            });
        } catch (error) {
            console.log("Add Hotel Favorite Error >>> ", error);
            next(error);
        }
    }

    async addRoomToFavorites(req, res, next) {
        try {
            const favorites = await services.addRoomToFavorites(req.user.id, req.params.roomId);
            return createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: "Room added to favorites",
                payload: favorites
            });
        } catch (error) {
            console.log("Add Room Favorite Error >>> ", error);
            next(error);
        }
    }

    async removeHotelFromFavorites(req, res, next) {
        try {
            const favorites = await services.removeHotelFromFavorites(req.user.id, req.params.hotelId);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: "Hotel removed from favorites",
                payload: favorites
            });
        } catch (error) {
            console.log("Remove Hotel Favorite Error >>> ", error);
            next(error);
        }
    }

    async removeRoomFromFavorites(req, res, next) {
        try {
            const favorites = await services.removeRoomFromFavorites(req.user.id, req.params.roomId);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: "Room removed from favorites",
                payload: favorites
            });
        } catch (error) {
            console.log("Remove Room Favorite Error >>> ", error);
            next(error);
        }
    }
}


const favoriteController = new FavoriteController();
module.exports = favoriteController;