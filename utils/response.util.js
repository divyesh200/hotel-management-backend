const createResponse = ({
    res,
    status,
    message,
    payload = {},
    pager = {},
    code
}) => {
    return res.status(status).json({
        status,
        message,
        payload,
        pager,
        code
    });
};

module.exports = createResponse