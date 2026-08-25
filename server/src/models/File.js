const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        folder: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Folder",
            default: null
        },

        fileUrl: {
            type: String,
            required: true
        },

        publicId: {
            type: String,
            default: ""
        },

        fileType: {
            type: String,
            required: true
        },

        fileSize: {
            type: Number,
            default: 0
        },

        isStarred: {
            type: Boolean,
            default: false
        },

        isTrashed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("File", fileSchema);