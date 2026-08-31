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

        // Uploaded files -> Cloudinary URL
        // Created files -> empty
        fileUrl: {
            type: String,
            default: ""
        },

        publicId: {
            type: String,
            default: ""
        },

        fileType: {
            type: String,
            required: true
        },

        // ⭐ Created file content
        content: {
            type: String,
            default: ""
        },

        // ⭐ Identify whether this was created inside StudentVault
        isCreated: {
            type: Boolean,
            default: false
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