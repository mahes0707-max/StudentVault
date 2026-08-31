const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadFile,
    getFiles,
    createFile,
    getFileById,
    renameFile,
    moveFileToTrash,
    toggleStarFile,
    getStarredFiles,
    getRecentFiles,
    getTrashFiles,
    restoreFile,
    permanentlyDeleteFile,
    openFile,
    downloadFile
} = require("../controllers/fileController");

// ==========================================
// GET MY FILES
// ==========================================
router.get(
    "/",
    protect,
    getFiles
);


// ==========================================
// UPLOAD FILE
// ==========================================
router.post(
    "/",
    protect,
    upload.single("file"),
    uploadFile
);

// ==========================================
// CREATE FILE
// POST /api/files/create
// ==========================================

router.post(
    "/create",
    protect,
    createFile
);

// ==========================================
// GET STARRED FILES
// IMPORTANT: Keep before /:id
// ==========================================
router.get(
    "/starred",
    protect,
    getStarredFiles
);

// Recent
router.get(
    "/recent",
    protect,
    getRecentFiles
);

// Trash
router.get(
    "/trash",
    protect,
    getTrashFiles
);


// ==========================================
// TOGGLE STAR
// ==========================================
router.patch(
    "/:id/star",
    protect,
    toggleStarFile
);

// Restore
router.patch(
    "/:id/restore",
    protect,
    restoreFile
);

// Permanent delete
router.delete(
    "/:id/permanent",
    protect,
    permanentlyDeleteFile
);


router.get(
    "/:id/open",
    protect,
    openFile
);

// ==========================================
// DOWNLOAD FILE
// ==========================================

router.get(
    "/:id/download",
    protect,
    downloadFile
);

// ==========================================
// GET SINGLE FILE
// ==========================================
router.get(
    "/:id",
    protect,
    getFileById
);


// ==========================================
// RENAME FILE
// ==========================================
router.put(
    "/:id",
    protect,
    renameFile
);


// ==========================================
// MOVE FILE TO TRASH
// ==========================================
router.delete(
    "/:id",
    protect,
    moveFileToTrash
);


module.exports = router;