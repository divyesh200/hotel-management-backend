const User = require('../models/user.model')
const bcrypt = require("bcryptjs");
const { hashPassword } = require('../utils/password.util');
class UserService {
    async getUsers() {
        return User.find()
    }
    async getUserById(id) {
        return User.findById(id);
    }
    async getUserByEmail(email) {
        return User.findOne({ email });
    }
    async createUser(data) {
        // Hash password before saving
        data.password = await hashPassword(data.password);
        const user = new User(data);
        return await user.save();
    }
    async updateUser(id, data) {
        return User.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteUser(id) {
        return User.findByIdAndDelete(id);
    }
}

const userService = new UserService();
module.exports = userService