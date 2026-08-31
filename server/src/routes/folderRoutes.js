const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const multer = require("multer");

const {

    createFolder,

    getFolders,

    getFolder,

    updateFolder,

    deleteFolder,

    uploadFolder,

    getFolderFiles,

    toggleStarFolder,

    getStarredFolders

} = require("../controllers/folderController");

const upload = multer({
  storage: multer.memoryStorage(),
});


router.post("/", protect, createFolder);

router.post(
    "/upload",
    protect,
    upload.array("files"),
    uploadFolder
);

router.get("/", protect, getFolders);


// STARRED FOLDERS
router.get(
    "/starred",
    protect,
    getStarredFolders
);


// TOGGLE FOLDER STAR
router.patch(
    "/:id/star",
    protect,
    toggleStarFolder
);


router.get(
    "/:id/files",
    protect,
    getFolderFiles
);

router.get("/:id", protect, getFolder);

router.put("/:id", protect, updateFolder);

router.delete("/:id", protect, deleteFolder);


module.exports = router;