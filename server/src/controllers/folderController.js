const Folder = require("../models/Folder");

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
            isTrashed: false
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


module.exports = {
    createFolder,
    getFolders,
    getFolder,
    updateFolder,
    deleteFolder
};