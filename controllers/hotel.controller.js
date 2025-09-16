const services = require("../services/hotel.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const checkOwnership = require("../utils/ownership.util");
const createResponse = require("../utils/response.util");

class HotelController {
    async getHotels(req, res, next) {
        try {
            const hotel = await services.getHotel(req.query);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.HOTEL.FETCH_SUCCESS,
                payload: hotel
            })
        } catch (error) {
            console.log("Get Hotel Error >>> ", error);
        }
    }
    async getHotelDetail(req, res, next) {
        try {
            const hotel = await services.getHotelById(req.params.id)
            if (!hotel) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.HOTEL.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.HOTEL.FETCH_SUCCESS,
                payload: hotel,
            });
        } catch (error) {
            console.log("Get Single User >>> ", error);
            next(error);
        }
    }
    async createHotel(req, res, next) {
        const formData = { ...req.body, user: req.user.id }
        try {
            const hotel = await services.createHotel(formData);
            createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.HOTEL.CREATE_SUCCESS,
                payload: hotel
            });
        } catch (error) {
            console.log("Create Hotel >>> ", error);
        }
    }
    async updateHotel(req, res, next) {
        try {
            const hotelData = await services.getHotelById(req.params.id)
            const errorCheck = checkOwnership({ resource: hotelData, userId: req.user.id, resourceName: "Hotel" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            const hotel = await services.updateHotel(req.params.id, req.body);
            if (!hotel) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.HOTEL.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.HOTEL.UPDATE_SUCCESS,
                payload: hotel,
            });
        } catch (error) {
            console.log("Update Hotel >>> ", error);
            next(error);
        }
    }
    async deleteHotel(req, res, next) {
        try {
            const hotelData = await services.getHotelById(req.params.id)

            const errorCheck = checkOwnership({ resource: hotelData, userId: req.user.id, resourceName: "Hotel" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            await services.deleteHotel(req.params.id);

            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.HOTEL.DELETE_SUCCESS,
            });
        } catch (error) {
            console.log("Delete HOTEL >>> ", error);
            next(error);
        }
    }
}

const hotelController = new HotelController();
module.exports = hotelController