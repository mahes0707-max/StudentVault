const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getSettings,
    updateSettings,
    getStorageInfo
} = require("../controllers/settingsController");


// ==========================================
// GET SETTINGS
// ==========================================
router.get(
    "/",
    protect,
    getSettings
);


// ==========================================
// UPDATE SETTINGS
// ==========================================
router.put(
    "/",
    protect,
    updateSettings
);


// ==========================================
// GET STORAGE
// ==========================================
router.get(
    "/storage",
    protect,
    getStorageInfo
);


module.exports = router;