const MESSAGES = {
    USER: {
        FETCH_SUCCESS: "Users fetched successfully!",
        FETCH_ONE_SUCCESS: "User fetched successfully!",
        CREATE_SUCCESS: "User created successfully!",
        UPDATE_SUCCESS: "User updated successfully!",
        DELETE_SUCCESS: "User deleted successfully!",
        INVALID_EMAIL: "Invalid Email!",
        INVALID_PASSWORD: "Invalid Password!",
        INVALID_CREDENTIALS: "Invalid Credentials!",
        LOGIN_SUCCESS: "Login Successfully!",

        NOT_FOUND: "User not found",
        CREATE_FAIL: "Failed to create user",
        UPDATE_FAIL: "Failed to update user",
        DELETE_FAIL: "Failed to delete user",
    },

    HOTEL: {
        FETCH_SUCCESS: "Hotels fetched successfully!",
        CREATE_SUCCESS: "Hotel created successfully!",
        UPDATE_SUCCESS: "Hotel updated successfully!",
        DELETE_SUCCESS: "Hotel deleted successfully!",

        NOT_FOUND: "Hotel not found",
    },

    ROOM: {
        FETCH_SUCCESS: "Rooms fetched successfully!",
        CREATE_SUCCESS: "Room created successfully!",
        UPDATE_SUCCESS: "Room updated successfully!",
        DELETE_SUCCESS: "Room deleted successfully!",

        NOT_FOUND: "Room not found",
    },

    AUTH: {
        LOGIN_SUCCESS: "Login successful!",
        REGISTER_SUCCESS: "Registration successful!",
        INVALID_CREDENTIALS: "Invalid email or password",
        UNAUTHORIZED: "Unauthorized access",
    },

    COMMON: {
        SERVER_ERROR: "Something went wrong. Please try again later.",
        BAD_REQUEST: "Invalid request data",
        FORBIDDEN: "You don’t have permission to perform this action",
        INVALID_TOKEN: "Invalid or expired token",
        NO_TOKEN: "Token is missing",
    }
};

module.exports = MESSAGES;
