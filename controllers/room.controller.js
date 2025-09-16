const roomService = require("../services/room.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const checkOwnership = require("../utils/ownership.util");
const createResponse = require("../utils/response.util");

class RoomController {
    async getRoom(req, res, next) {
        try {
            const room = await roomService.getRoom(req.query);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.ROOM.FETCH_SUCCESS,
                payload: room.data,
                pager: room.pager
            })
        } catch (error) {
            console.log("Get Room >>> ", error);
        }
    }
    async getRoomDetail(req, res, next) {
        try {
            const room = await roomService.getRoomById(req.params.id)
            if (!room) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.ROOM.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.ROOM.FETCH_SUCCESS,
                payload: room,
            });
        } catch (error) {
            console.log("Get Single Room >>> ", error);
            next(error);
        }
    }
    async createRoom(req, res, next) {
        try {
            const formData = { ...req.body, user: req.user.id }
            const room = await roomService.createRoom(formData);
            createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.HOTEL.CREATE_SUCCESS,
                payload: room
            });
        } catch (error) {
            console.log("Create Room >>> ", error);
        }
    }
    async updateRoom(req, res, next) {
        try {
            const roomData = await roomService.getRoomById(req.params.id)

            const errorCheck = checkOwnership({ resource: roomData, userId: req.user.id, resourceName: "Room" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            const room = await roomService.updateRoom(req.params.id, req.body);
            if (!room) {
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
                payload: room,
            });
        } catch (error) {
            console.log("Update Room >>> ", error);
            next(error);
        }
    }
    async deleteRoom(req, res, next) {
        try {
            const room = await roomService.getRoomById(req.params.id)
            const errorCheck = checkOwnership({ resource: room, userId: req.user.id, resourceName: "Room" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            await roomService.deleteRoom(req.params.id);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.ROOM.DELETE_SUCCESS,
            });
        } catch (error) {
            console.log("Delete Room >>> ", error);
            next(error);
        }
    }
}

const roomController = new RoomController();
module.exports = roomController