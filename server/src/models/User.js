const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            default: ""
        },

        department: {
            type: String,
            default: ""
        },

        yearBatch: {
            type: String,
            default: ""
        },

        college: {
            type: String,
            default: ""
        },

        bio: {
            type: String,
            default: ""
        },

        profileImage: {
            type: String,
            default: ""
        },
        role: {
            type: String,
            default: "Student",
            trim: true
        },
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);