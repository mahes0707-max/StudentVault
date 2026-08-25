const Settings = require("../models/Settings");
const File = require("../models/File");


// ==========================================
// GET SETTINGS
// GET /api/settings
// ==========================================
const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne({
            user: req.user.userId
        });

        // Create default settings if not exists
        if (!settings) {
            settings = await Settings.create({
                user: req.user.userId
            });
        }

        res.status(200).json({
            message: "Settings fetched successfully",
            settings
        });

    } catch (error) {
        console.error("Get settings error:", error);

        res.status(500).json({
            message: "Failed to fetch settings",
            error: error.message
        });
    }
};


// ==========================================
// UPDATE SETTINGS
// PUT /api/settings
// ==========================================
const updateSettings = async (req, res) => {
    try {
        const {
            theme,
            language,
            autoDeleteFromTrash,
            trashRetentionDays,
            notifications
        } = req.body;

        let settings = await Settings.findOne({
            user: req.user.userId
        });

        // Create settings if not available
        if (!settings) {
            settings = new Settings({
                user: req.user.userId
            });
        }

        // Appearance
        if (theme !== undefined) {
            settings.theme = theme;
        }

        // Language
        if (language !== undefined) {
            settings.language = language;
        }

        // Auto delete
        if (autoDeleteFromTrash !== undefined) {
            settings.autoDeleteFromTrash = autoDeleteFromTrash;
        }

        // Retention days
        if (trashRetentionDays !== undefined) {
            settings.trashRetentionDays = trashRetentionDays;
        }

        // Notifications
        if (notifications !== undefined) {

            if (notifications.email !== undefined) {
                settings.notifications.email = notifications.email;
            }

            if (notifications.security !== undefined) {
                settings.notifications.security = notifications.security;
            }

            if (notifications.fileActivity !== undefined) {
                settings.notifications.fileActivity =
                    notifications.fileActivity;
            }
        }

        await settings.save();

        res.status(200).json({
            message: "Settings updated successfully",
            settings
        });

    } catch (error) {
        console.error("Update settings error:", error);

        res.status(500).json({
            message: "Failed to update settings",
            error: error.message
        });
    }
};


// ==========================================
// GET STORAGE
// GET /api/settings/storage
// ==========================================
const getStorageInfo = async (req, res) => {
    try {

        const result = await File.aggregate([
            {
                $match: {
                    owner: req.user.userId
                }
            },
            {
                $group: {
                    _id: null,
                    totalUsed: {
                        $sum: "$fileSize"
                    },
                    fileCount: {
                        $sum: 1
                    }
                }
            }
        ]);

        const usedBytes =
            result.length > 0
                ? result[0].totalUsed
                : 0;

        const fileCount =
            result.length > 0
                ? result[0].fileCount
                : 0;

        // StudentVault storage limit
        const totalStorageBytes = 20 * 1024 * 1024 * 1024;

        const usedGB =
            usedBytes / (1024 * 1024 * 1024);

        const totalGB = 20;

        const percentage =
            (usedBytes / totalStorageBytes) * 100;

        res.status(200).json({
            message: "Storage information fetched successfully",

            storage: {
                usedBytes,
                usedGB: Number(usedGB.toFixed(2)),

                totalBytes: totalStorageBytes,
                totalGB,

                percentage: Number(
                    Math.min(percentage, 100).toFixed(2)
                ),

                fileCount
            }
        });

    } catch (error) {
        console.error("Get storage error:", error);

        res.status(500).json({
            message: "Failed to fetch storage information",
            error: error.message
        });
    }
};


module.exports = {
    getSettings,
    updateSettings,
    getStorageInfo
};