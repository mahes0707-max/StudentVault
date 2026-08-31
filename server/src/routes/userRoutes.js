const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const profileUpload = require("../middleware/profileUploadMiddleware");

const {
    getProfile,
    updateProfile,
    updateProfilePhoto,
    changePassword
} = require("../controllers/userController");


// =====================================================
// GET PROFILE
// GET /api/users/profile
// =====================================================
router.get(
    "/profile",
    protect,
    getProfile
);


// =====================================================
// UPDATE PROFILE
// PUT /api/users/profile
// =====================================================
router.put(
    "/profile",
    protect,
    updateProfile
);


// =====================================================
// UPDATE PROFILE PHOTO
// PUT /api/users/profile/photo
// =====================================================
router.put(
    "/profile/photo",
    protect,
    profileUpload.single("profileImage"),
    updateProfilePhoto
);


// =====================================================
// CHANGE PASSWORD
// PUT /api/users/change-password
// =====================================================
router.put(
    "/change-password",
    protect,
    changePassword
);


module.exports = router;
