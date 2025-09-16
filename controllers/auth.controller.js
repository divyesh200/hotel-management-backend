const services = require("../services/user.service");
const { generateToken } = require("../utils/jwt.util");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const createResponse = require("../utils/response.util");
const AppError = require("../utils/appError.util");
const { comparePassword } = require("../utils/password.util");
const { USER_ROLES } = require("../constant");

class AuthController {
    async signup(req, res, next) {
        try {
            const { role } = req.body;
            const allowedRoles = [USER_ROLES.USER, USER_ROLES.DEALER];
            const userRole = allowedRoles.includes(role) ? role : USER_ROLES.USER;

            const user = await services.createUser({ ...req.body, role: userRole });
            const token = generateToken(user._id, user.role);

            const { password, ...userWithoutPassword } = user._doc;

            return createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.USER.CREATE_SUCCESS,
                payload: { ...userWithoutPassword, token },
            });
        } catch (error) {
            console.log("Signup Error >>>", error);
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const user = await services.getUserByEmail(email);

            if (!user) {
                return next(new AppError(MESSAGES.USER.INVALID_EMAIL, HTTP_STATUS.UNAUTHORIZED));
            }

            const isPasswordValid = await comparePassword(password, user.password);
            if (!isPasswordValid) {
                return next(new AppError(MESSAGES.USER.INVALID_PASSWORD, HTTP_STATUS.UNAUTHORIZED));
            }

            const token = generateToken(user._id, user.role);
            const { password: _, ...userData } = user._doc;

            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.USER.LOGIN_SUCCESS,
                payload: { ...userData, token },
            });
        } catch (error) {
            console.log("Login Error >>>", error);
            next(error);
        }
    }
}

module.exports = new AuthController();
