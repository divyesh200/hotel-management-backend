const { verifyToken } = require("../utils/jwt.util");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const AppError = require("../utils/appError.util");


const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }
    if (!token) {
        return next(new AppError(MESSAGES.COMMON.NO_TOKEN, HTTP_STATUS.UNAUTHORIZED));
    }
    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return next(new AppError(MESSAGES.COMMON.INVALID_TOKEN, HTTP_STATUS.UNAUTHORIZED));
    }
}

// ✅ Role check (only allow specific roles)
const restrictTo = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new AppError(
                    `Access denied: Only ${allowedRoles.join(" or ")} can access this route.`,
                    HTTP_STATUS.FORBIDDEN
                )
            );
        }
        next();
    };
};

module.exports = { protect, restrictTo };