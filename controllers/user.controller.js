const services = require("../services/user.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const { generateToken } = require("../utils/jwt.util");
const MESSAGES = require("../utils/message.util");
const createResponse = require("../utils/response.util");

class UserController {
    async getUser(req, res, next) {
        try {
            const users = await services.getUsers();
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
            const user = await services.getUserById(req.params.id)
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
            const { role } = req.body;
            const allowedRoles = ["user", "dealer"];
            const userRole = allowedRoles.includes(role) ? role : "user";
            const formData = { ...req.body, role: userRole };
            const user = await services.createUser(formData);

            // Generate token
            const token = generateToken(user._id, user.role);

            // Don’t return password
            const { password, ...userWithoutPassword } = user._doc;

            return createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.USER.CREATE_SUCCESS,
                payload: { ...userWithoutPassword, token },
            });
        } catch (error) {
            console.log("Create User Error >>> ", error);
            next(error);
        }
    }
    async updateUser(req, res, next) {
        try {
            const user = await services.updateUser(req.params.id, req.body);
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
            const user = await services.deleteUser(req.params.id);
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