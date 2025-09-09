// middlewares/error.middleware.js
const createResponse = require("../utils/response.util");
const HTTP_STATUS = require("../utils/httpStatus.util");

const errorHandler = (err, req, res, next) => {
    console.error("❌ Error: ", err);

    // Default values
    const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = err.message || "Something went wrong";

    return createResponse({
        res,
        status: statusCode,
        message,
    });
};

module.exports = errorHandler;
