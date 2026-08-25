const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createFolder,
    getFolders,
    getFolder,
    updateFolder,
    deleteFolder
} = require("../controllers/folderController");


// Create folder
router.post("/", protect, createFolder);

// Get all folders
router.get("/", protect, getFolders);

// Get single folder
router.get("/:id", protect, getFolder);

// Rename folder
router.put("/:id", protect, updateFolder);

// Delete folder
router.delete("/:id", protect, deleteFolder);


module.exports = router;