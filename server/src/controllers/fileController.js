const File = require("../models/File");
const cloudinary = require("../config/cloudinary");

// ==========================================
// UPLOAD FILE
// POST /api/files
// ==========================================
const uploadFile = async (req, res) => {
    try {
        // Check whether file exists
        if (!req.file) {
            return res.status(400).json({
                message: "Please select a file"
            });
        }

        const { folder } = req.body;

        // Upload file to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "studentvault"
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            uploadStream.end(req.file.buffer);
        });

        // Save file information in MongoDB
        const file = await File.create({
            name: req.file.originalname,
            owner: req.user.userId,
            folder: folder || null,
            fileUrl: uploadResult.secure_url,
            publicId: uploadResult.public_id,
            fileType: req.file.mimetype,
            fileSize: req.file.size,
            isStarred: false,
            isTrashed: false
        });

        res.status(201).json({
            message: "File uploaded successfully",
            file
        });

    } catch (error) {
        console.error("File upload error:", error);

        res.status(500).json({
            message: "File upload failed",
            error: error.message
        });
    }
};


// ==========================================
// GET MY FILES
// GET /api/files
// ==========================================
const getFiles = async (req, res) => {
    try {
        const files = await File.find({
            owner: req.user.userId,
            isTrashed: false
        })
            .populate("folder", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Files fetched successfully",
            count: files.length,
            files
        });

    } catch (error) {
        console.error("Get files error:", error);

        res.status(500).json({
            message: "Failed to fetch files",
            error: error.message
        });
    }
};


// ==========================================
// GET SINGLE FILE
// GET /api/files/:id
// ==========================================
const getFileById = async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: false
        }).populate("folder", "name");

        if (!file) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        res.status(200).json({
            message: "File fetched successfully",
            file
        });

    } catch (error) {
        console.error("Get file error:", error);

        res.status(500).json({
            message: "Failed to fetch file",
            error: error.message
        });
    }
};


// ==========================================
// RENAME FILE
// PUT /api/files/:id
// ==========================================
const renameFile = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "File name is required"
            });
        }

        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: false
        });

        if (!file) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        file.name = name.trim();

        await file.save();

        res.status(200).json({
            message: "File renamed successfully",
            file
        });

    } catch (error) {
        console.error("Rename file error:", error);

        res.status(500).json({
            message: "Failed to rename file",
            error: error.message
        });
    }
};


// ==========================================
// MOVE FILE TO TRASH
// DELETE /api/files/:id
// ==========================================
const moveFileToTrash = async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: false
        });

        if (!file) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        file.isTrashed = true;

        await file.save();

        res.status(200).json({
            message: "File moved to trash successfully",
            file
        });

    } catch (error) {
        console.error("Move file to trash error:", error);

        res.status(500).json({
            message: "Failed to move file to trash",
            error: error.message
        });
    }
};

// ==========================================
// TOGGLE STAR FILE
// PATCH /api/files/:id/star
// ==========================================
const toggleStarFile = async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: false
        });

        if (!file) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        file.isStarred = !file.isStarred;

        await file.save();

        res.status(200).json({
            message: file.isStarred
                ? "File added to starred"
                : "File removed from starred",
            file
        });

    } catch (error) {
        console.error("Toggle star error:", error);

        res.status(500).json({
            message: "Failed to update starred status",
            error: error.message
        });
    }
};

// ==========================================
// GET STARRED FILES
// GET /api/files/starred
// ==========================================
const getStarredFiles = async (req, res) => {
    try {
        const files = await File.find({
            owner: req.user.userId,
            isStarred: true,
            isTrashed: false
        })
            .populate("folder", "name")
            .sort({ updatedAt: -1 });

        res.status(200).json({
            message: "Starred files fetched successfully",
            count: files.length,
            files
        });

    } catch (error) {
        console.error("Get starred files error:", error);

        res.status(500).json({
            message: "Failed to fetch starred files",
            error: error.message
        });
    }
};

// ==========================================
// GET RECENT FILES
// GET /api/files/recent
// ==========================================
const getRecentFiles = async (req, res) => {
    try {
        const files = await File.find({
            owner: req.user.userId,
            isTrashed: false
        })
            .populate("folder", "name")
            .sort({ updatedAt: -1 })
            .limit(20);

        res.status(200).json({
            message: "Recent files fetched successfully",
            count: files.length,
            files
        });

    } catch (error) {
        console.error("Get recent files error:", error);

        res.status(500).json({
            message: "Failed to fetch recent files",
            error: error.message
        });
    }
};


// ==========================================
// GET TRASH FILES
// GET /api/files/trash
// ==========================================
const getTrashFiles = async (req, res) => {
    try {
        const files = await File.find({
            owner: req.user.userId,
            isTrashed: true
        })
            .populate("folder", "name")
            .sort({ updatedAt: -1 });

        res.status(200).json({
            message: "Trash files fetched successfully",
            count: files.length,
            files
        });

    } catch (error) {
        console.error("Get trash files error:", error);

        res.status(500).json({
            message: "Failed to fetch trash files",
            error: error.message
        });
    }
};


// ==========================================
// RESTORE FILE
// PATCH /api/files/:id/restore
// ==========================================
const restoreFile = async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: true
        });

        if (!file) {
            return res.status(404).json({
                message: "Trashed file not found"
            });
        }

        file.isTrashed = false;

        await file.save();

        res.status(200).json({
            message: "File restored successfully",
            file
        });

    } catch (error) {
        console.error("Restore file error:", error);

        res.status(500).json({
            message: "Failed to restore file",
            error: error.message
        });
    }
};

// ==========================================
// PERMANENTLY DELETE FILE
// DELETE /api/files/:id/permanent
// ==========================================
const permanentlyDeleteFile = async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            owner: req.user.userId,
            isTrashed: true
        });

        if (!file) {
            return res.status(404).json({
                message: "Trashed file not found"
            });
        }

        // Delete file from Cloudinary
        if (file.publicId) {
            await cloudinary.uploader.destroy(file.publicId, {
                resource_type: "raw"
            });
        }

        // Delete file document from MongoDB
        await File.findByIdAndDelete(file._id);

        res.status(200).json({
            message: "File permanently deleted"
        });

    } catch (error) {
        console.error("Permanent delete error:", error);

        res.status(500).json({
            message: "Failed to permanently delete file",
            error: error.message
        });
    }
};



module.exports = {
    uploadFile,
    getFiles,
    getFileById,
    renameFile,
    moveFileToTrash,
    toggleStarFile,
    getStarredFiles,
    getRecentFiles,
    getTrashFiles,
    restoreFile,
    permanentlyDeleteFile
};
