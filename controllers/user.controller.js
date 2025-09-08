

const userService = require("../services/user.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const createResponse = require("../utils/response.util");

class UserController {
    async getUser(req, res, next) {
        try {
            const users = await userService.getUsers();
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.USER.FETCH_SUCCESS,
                payload: { data: users },
            });
        } catch (error) {
            console.log("Get Users >>> ", error);
            next(error);
        }
    }
    async getUserDetail(req, res, next) {
        try {
            const user = await userService.getUserById(req.params.id)
                if (!user) {
                    return createResponse({
                        res,
                        status: HTTP_STATUS.NOT_FOUND,
                        message: MESSAGES.USER.NOT_FOUND,
                    });
                }

            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.USER.FETCH_ONE_SUCCESS,
                payload: user,
            });
        } catch (error) {
            console.log("Get Single User >>> ", error);
            next(error);
        }
    }
    async createUser(req, res, next) {
        try {
            const user = await userService.createUser(req.body);
            return createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.USER.CREATE_SUCCESS,
                payload: user,
            });
        } catch (error) {
            console.log("Create User >>> ", error);
            next(error);
        }
    }
    async updateUser(req, res, next) {
        try {
            const user = await userService.updateUser(req.params.id, req.body);
            if (!user) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.USER.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.USER.UPDATE_SUCCESS,
                payload: user,
            });
        } catch (error) {
            console.log("Update User >>> ", error);
            next(error);
        }
    }
    async deleteUser(req, res, next) {
        try {
            const user = await userService.deleteUser(req.params.id);
            if (!user) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.USER.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.USER.DELETE_SUCCESS,
            });
        } catch (error) {
            console.log("Delete User >>> ", error);
            next(error);
        }
    }
}

const userController = new UserController();
module.exports = userController