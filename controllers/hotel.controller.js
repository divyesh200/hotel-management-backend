const hotelService = require("../services/hotel.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const createResponse = require("../utils/response.util");

class HotelController {
    async getHotels(req, res, next) {
        try {
            const hotel = await hotelService.getHotel();
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.HOTEL.FETCH_SUCCESS,
                payload: hotel
            })
        } catch (error) {
            console.log("Get Hotel >>> ", error);
        }
    }
    async getHotelDetail(req, res, next) {
        try {
            const hotel = await hotelService.getHotelById(req.params.id)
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
        try {
            const hotel = await hotelService.createHotel(req.body);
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
            const hotel = await hotelService.updateHotel(req.params.id, req.body);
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
            const user = await hotelService.deleteHotel(req.params.id);
            if (!user) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.HOTEL.NOT_FOUND,
                });
            }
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