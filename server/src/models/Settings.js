const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        // Appearance
        theme: {
            type: String,
            enum: ["light", "dark", "system"],
            default: "system"
        },

        // Language
        language: {
            type: String,
            enum: ["en", "ta"],
            default: "en"
        },

        // Trash
        autoDeleteFromTrash: {
            type: Boolean,
            default: true
        },

        trashRetentionDays: {
            type: Number,
            default: 30
        },

        // Notifications
        notifications: {
            email: {
                type: Boolean,
                default: true
            },

            security: {
                type: Boolean,
                default: true
            },

            fileActivity: {
                type: Boolean,
                default: true
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Settings", settingsSchema);