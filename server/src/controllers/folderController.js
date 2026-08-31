const Folder = require("../models/Folder");
const File = require("../models/File");
const path = require("path");
const cloudinary = require("../config/cloudinary");
// Create Folder
const createFolder = async (req, res) => {
    try {
        const { name, parentFolder } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Folder name is required"
            });
        }

        const folder = await Folder.create({
            name: name.trim(),
            owner: req.user.userId,
            parentFolder: parentFolder || null
        });

        res.status(201).json({
            message: "Folder created successfully",
            folder
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create folder",
            error: error.message
        });
    }
};


// Get My Folders
const getFolders = async (req, res) => {
    try {
        const folders = await Folder.find({
            owner: req.user.userId,
            isTrashed: { $ne: true }
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Folders fetched successfully",
            folders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch folders",
            error: error.message
        });
    }
};


// Get Single Folder
const getFolder = async (req, res) => {
    try {
        const folder = await Folder.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            });
        }

        res.status(200).json({
            folder
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch folder",
            error: error.message
        });
    }
};


// Rename Folder
const updateFolder = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Folder name is required"
            });
        }

        const folder = await Folder.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            });
        }

        folder.name = name.trim();

        const updatedFolder = await folder.save();

        res.status(200).json({
            message: "Folder updated successfully",
            folder: updatedFolder
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update folder",
            error: error.message
        });
    }
};


// Delete Folder
const deleteFolder = async (req, res) => {
    try {
        const folder = await Folder.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            });
        }

        await folder.deleteOne();

        res.status(200).json({
            message: "Folder deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete folder",
            error: error.message
        });
    }
};

// Upload Folder
const uploadFolder = async (req, res) => {
    try {

        const { folderName } = req.body;

        if (!folderName || !folderName.trim()) {
            return res.status(400).json({
                message: "Folder name is required"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "No files uploaded"
            });
        }


        // =====================================
        // CREATE FOLDER
        // =====================================

        const folder = await Folder.create({
            name: folderName.trim(),
            owner: req.user.userId,
            parentFolder: null
        });


        const uploadedFiles = [];


        // =====================================
        // UPLOAD EACH FILE
        // =====================================

        for (const uploadedFile of req.files) {

            const resourceType =
                uploadedFile.mimetype === "application/pdf"
                    ? "image"
                    : uploadedFile.mimetype.startsWith("image/")
                        ? "image"
                        : "raw";


            // Upload to Cloudinary
            const uploadResult = await new Promise(
                (resolve, reject) => {

                    const uploadStream =
                        cloudinary.uploader.upload_stream(

                            {
                                folder: "studentvault",
                                resource_type: resourceType
                            },

                            (error, result) => {

                                if (error) {
                                    reject(error);
                                } else {
                                    resolve(result);
                                }

                            }
                        );


                    uploadStream.end(
                        uploadedFile.buffer
                    );

                }
            );


            // =====================================
            // SAVE FILE IN DATABASE
            // =====================================

            const file = await File.create({

                name: uploadedFile.originalname,

                owner: req.user.userId,

                folder: folder._id,

                fileUrl: uploadResult.secure_url,

                publicId: uploadResult.public_id,

                fileType: uploadedFile.mimetype,

                fileSize: uploadedFile.size,

                content: "",

                isCreated: false,

                isStarred: false,

                isTrashed: false

            });


            uploadedFiles.push(file);
        }


        // =====================================
        // RESPONSE
        // =====================================

        res.status(201).json({

            message: "Folder uploaded successfully",

            folder,

            files: uploadedFiles

        });


    } catch (error) {

        console.error(
            "UPLOAD FOLDER ERROR:",
            error
        );

        res.status(500).json({

            message: "Failed to upload folder",

            error: error.message

        });

    }
};

const getFolderFiles = async (req, res) => {
    try {

        const folder = await Folder.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            });
        }

       const files = await File.find({
            folder: req.params.id,
            owner: req.user.userId,
            isTrashed: { $ne: true }
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            message: "Folder files fetched successfully",
            folder,
            files
        });

    } catch (error) {

        console.error("GET FOLDER FILES ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch folder files",
            error: error.message
        });
    }
};

// ==========================================
// TOGGLE STAR FOLDER
// ==========================================

const toggleStarFolder = async (req, res) => {
    try {

        const folder = await Folder.findOne({
            _id: req.params.id,
            owner: req.user.userId
        });

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            });
        }

        folder.isStarred = !folder.isStarred;

        await folder.save();

        res.status(200).json({
            message: folder.isStarred
                ? "Folder added to starred"
                : "Folder removed from starred",

            folder
        });

    } catch (error) {

        console.error(
            "TOGGLE STAR FOLDER ERROR:",
            error
        );

        res.status(500).json({
            message: "Failed to update folder star",
            error: error.message
        });
    }
};


// ==========================================
// GET STARRED FOLDERS
// ==========================================

const getStarredFolders = async (req, res) => {
    try {

        const folders = await Folder.find({
            owner: req.user.userId,
            isStarred: true,
            isTrashed: { $ne: true }
        }).sort({
            updatedAt: -1
        });

        res.status(200).json({
            message: "Starred folders fetched successfully",
            folders
        });

    } catch (error) {

        console.error(
            "GET STARRED FOLDERS ERROR:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch starred folders",
            error: error.message
        });
    }
};

module.exports = {
    createFolder,
    getFolders,
    getFolder,
    updateFolder,
    deleteFolder,
    uploadFolder,
    getFolderFiles,
    toggleStarFolder,
    getStarredFolders
};