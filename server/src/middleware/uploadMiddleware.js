const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({
    storage,

    limits: {
        fileSize: 10 * 1024 * 1024 // 10 MB
    },

    fileFilter: (req, file, cb) => {

        const allowedTypes = [

    // ==============================
    // Documents
    // ==============================
    "application/pdf",

    "text/plain",
    "text/csv",

    // ==============================
    // Images
    // ==============================
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",

    // ==============================
    // Code files
    // ==============================
    "text/html",
    "text/css",
    "text/javascript",
    "application/javascript",
    "application/json",

    "text/x-c",
    "text/x-c++",
    "text/x-java-source",
    "text/x-python",

    // Some browsers send code files
    // as plain text or octet-stream
    "application/octet-stream"
];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("This file type is not supported"));
        }
    }
});

module.exports = upload;