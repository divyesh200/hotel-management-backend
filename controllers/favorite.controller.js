const services = require("../services/favorites.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const checkOwnership = require("../utils/ownership.util");
const createResponse = require("../utils/response.util");

class FavoriteController {
    async getFavorite(req, res, next) {
        try {
            const category = await services.getFavorites(req.query);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.FAVORITE.FETCH_SUCCESS,
                payload: category
            })
        } catch (error) {
            console.log("Get FAVORITE ERROR >>> ", error);
        }
    }
    async getFavoriteDetail(req, res, next) {
        try {
            const category = await services.getFavoritesById(req.params.id)
            if (!category) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.FAVORITE.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.FAVORITE.FETCH_SUCCESS,
                payload: category,
            });
        } catch (error) {
            console.log("Get Single FAVORITE ERROR >>> ", error);
            next(error);
        }
    }
    async createFavorite(req, res, next) {
        const formData = { ...req.body, user: req.user.id }
        try {
            const category = await services.createFavorites(formData);
            createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.FAVORITE.CREATE_SUCCESS,
                payload: category
            });
        } catch (error) {
            console.log("Create Favorite Error >>> ", error);
        }
    }
    async updateFavorite(req, res, next) {
        try {
            const categoryData = await services.getFavoritesById(req.params.id)
            const errorCheck = checkOwnership({ resource: categoryData, userId: req.user.id, resourceName: "Equipment" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            const category = await services.updateFavorites(req.params.id, req.body);
            if (!category) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.FAVORITE.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.FAVORITE.UPDATE_SUCCESS,
                payload: category,
            });
        } catch (error) {
            console.log("Update FAVORITE ERROR >>> ", error);
            next(error);
        }
    }
    async deleteFavorite(req, res, next) {
        try {
            const categoryData = await services.getFavoritesById(req.params.id)

            const errorCheck = checkOwnership({ resource: categoryData, userId: req.user.id, resourceName: "Equipment" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            await services.deleteFavorites(req.params.id);

            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.FAVORITE.DELETE_SUCCESS,
            });
        } catch (error) {
            console.log("Delete FAVORITE ERROR >>> ", error);
            next(error);
        }
    }
}


const favoriteController = new FavoriteController();
module.exports = favoriteController;