const bcrypt = require("bcryptjs");
const cloudinary = require("../config/cloudinary");
const User = require("../models/User");
const File = require("../models/File");
const Folder = require("../models/Folder");


// =====================================================
// GET PROFILE
// GET /api/users/profile
// =====================================================
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // -----------------------------------------
        // Total files
        // -----------------------------------------
        const totalFiles = await File.countDocuments({
            owner: req.user.userId,
            isTrashed: false
        });

        // -----------------------------------------
        // Total folders
        // -----------------------------------------
        const totalFolders = await Folder.countDocuments({
            owner: req.user.userId
        });

        // -----------------------------------------
        // Starred files
        // -----------------------------------------
        const starredItems = await File.countDocuments({
            owner: req.user.userId,
            isStarred: true,
            isTrashed: false
        });

        // -----------------------------------------
        // Recent files
        // Files created in last 7 days
        // -----------------------------------------
        const sevenDaysAgo = new Date(
            Date.now() - 7 * 24 * 60 * 60 * 1000
        );

        const recentItems = await File.countDocuments({
            owner: req.user.userId,
            isTrashed: false,
            createdAt: {
                $gte: sevenDaysAgo
            }
        });

        res.status(200).json({
            message: "Profile fetched successfully",

            user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,

                    role: user.role || "",

                    phone: user.phone || "",
                    department: user.department || "",
                    yearBatch: user.yearBatch || "",
                    college: user.college || "",
                    bio: user.bio || "",
                    profileImage: user.profileImage || "",
                    joinedAt: user.createdAt
                },

            overview: {
                totalFiles,
                totalFolders,
                starredItems,
                recentItems
            }
        });

    } catch (error) {

        console.error("Get profile error:", error);

        res.status(500).json({
            message: "Failed to fetch profile",
            error: error.message
        });
    }
};


// =====================================================
// UPDATE PROFILE
// PUT /api/users/profile
// =====================================================
const updateProfile = async (req, res) => {
    try {
        const {
            name,
            phone,
            department,
            yearBatch,
            college,
            bio,
            profileImage
        } = req.body || {};

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // -----------------------------------------
        // Update only provided values
        // -----------------------------------------

        if (name !== undefined) {
            const trimmedName = name.trim();

            if (!trimmedName) {
                return res.status(400).json({
                    message: "Name cannot be empty"
                });
            }

            user.name = trimmedName;
        }

        if (phone !== undefined) {
            user.phone = phone.trim();
        }

        if (department !== undefined) {
            user.department = department.trim();
        }

        if (yearBatch !== undefined) {
            user.yearBatch = yearBatch.trim();
        }

        if (college !== undefined) {
            user.college = college.trim();
        }

        if (bio !== undefined) {
            user.bio = bio.trim();
        }

        if (profileImage !== undefined) {
            user.profileImage = profileImage;
        }

        const updatedUser = await user.save();

        res.status(200).json({
            message: "Profile updated successfully",

            user: {
                    id: user._id,
                    name: updatedUser.name,
                    email: updatedUser.email,

                    role: updatedUser.role || "",

                    phone: updatedUser.phone || "",
                    department: updatedUser.department || "",
                    yearBatch: updatedUser.yearBatch || "",
                    college: updatedUser.college || "",
                    bio: updatedUser.bio || "",
                    profileImage: updatedUser.profileImage || "",
                    joinedAt: updatedUser.createdAt
                }
        });

    } catch (error) {

        // Duplicate email protection
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        console.error("Update profile error:", error);

        res.status(500).json({
            message: "Failed to update profile",
            error: error.message
        });
    }
};


// =====================================================
// CHANGE PASSWORD
// PUT /api/users/change-password
// =====================================================
const changePassword = async (req, res) => {
    try {
        const {
            currentPassword,
            newPassword
        } = req.body;

        // -----------------------------------------
        // Validate input
        // -----------------------------------------
        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message:
                    "Current password and new password are required"
            });
        }

        // -----------------------------------------
        // Validate new password length
        // -----------------------------------------
        if (newPassword.length < 6) {
            return res.status(400).json({
                message:
                    "New password must be at least 6 characters"
            });
        }

        // -----------------------------------------
        // Find user
        // -----------------------------------------
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // -----------------------------------------
        // Compare current password
        // -----------------------------------------
        const isPasswordMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Current password is incorrect"
            });
        }

        // -----------------------------------------
        // Hash new password
        // -----------------------------------------
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            message: "Password changed successfully"
        });

    } catch (error) {

        console.error("Change password error:", error);

        res.status(500).json({
            message: "Failed to change password",
            error: error.message
        });
    }
};

// =====================================================
// UPDATE PROFILE PHOTO
// PUT /api/users/profile/photo
// =====================================================
const updateProfilePhoto = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a profile image"
            });
        }

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const uploadResult = await new Promise((resolve, reject) => {

            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "studentvault/profile-images",
                    resource_type: "image"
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

        user.profileImage = uploadResult.secure_url;

        await user.save();

        res.status(200).json({
            message: "Profile photo updated successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role || "",
                phone: user.phone || "",
                department: user.department || "",
                yearBatch: user.yearBatch || "",
                college: user.college || "",
                bio: user.bio || "",
                profileImage: user.profileImage || "",
                joinedAt: user.createdAt
            }
        });

    } catch (error) {

        console.error("Profile photo upload error:", error);

        res.status(500).json({
            message: "Failed to update profile photo",
            error: error.message
        });
    }
};


module.exports = {
    getProfile,
    updateProfile,
    updateProfilePhoto,
    changePassword
};