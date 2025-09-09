
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String, require: true
        },
        email: {
            type: String, require: true, unique: true
        },
        password: {
            type: String, require: true
        },
        role: {
            type: String,
            enum: ["user", "dealer", "admin"],
            default: "user"
        }
    }
    , { timestamps: true }
)

// Remove password & __v when converting to JSON
UserSchema.set("toJSON", {
    transform: function (doc, ret, options) {
        delete ret.password;
        delete ret.__v;
        return ret;
    },
});

module.exports = mongoose.model("User", UserSchema)