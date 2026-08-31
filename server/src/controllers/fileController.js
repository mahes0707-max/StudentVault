const File = require("../models/File");
const cloudinary = require("../config/cloudinary");
const PDFDocument = require("pdfkit");
const { Document, Packer, Paragraph } = require("docx");
const PptxGenJS = require("pptxgenjs");
const ExcelJS = require("exceljs");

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
        const resourceType =
    req.file.mimetype === "application/pdf"
        ? "image"
        : req.file.mimetype.startsWith("image/")
            ? "image"
            : "raw";

            const uploadResult = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "studentvault",
                        resource_type: resourceType,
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

            content: "",
            isCreated: false,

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
// CREATE FILE
// POST /api/files/create
// ==========================================
// ==========================================
// CREATE FILE
// POST /api/files/create
// ==========================================
const createFile = async (req, res) => {
    try {
        const { name, fileType, content, folder } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "File name is required"
            });
        }

        if (content === undefined) {
            return res.status(400).json({
                message: "File content is required"
            });
        }

        const type = fileType?.toUpperCase();

        const extensions = {
            TXT: "txt",
            MD: "md",
            C: "c",
            CPP: "cpp",
            JAVA: "java",
            PY: "py",
            JS: "js",
            JSX: "jsx",
            TS: "ts",
            TSX: "tsx",
            HTML: "html",
            CSS: "css",
            JSON: "json",
            SQL: "sql",
            CSV: "csv",
        };

        const extension = extensions[type];

        if (!extension) {
            return res.status(400).json({
                message: "Unsupported file type"
            });
        }

        const finalName = name.includes(".")
            ? name.trim()
            : `${name.trim()}.${extension}`;

        // ==========================================
        // TEXT / CODE FILES
        // ==========================================

        const editorTypes = [
            "TXT",
            "MD",
            "C",
            "CPP",
            "JAVA",
            "PY",
            "JS",
            "JSX",
            "TS",
            "TSX",
            "HTML",
            "CSS",
            "JSON",
            "SQL",
            "CSV"
        ];

        // ==========================================
        // SAVE TEXT/CODE DIRECTLY TO MONGODB
        // ==========================================

        if (editorTypes.includes(type)) {

            const file = await File.create({
                name: finalName,
                owner: req.user.userId,
                folder: folder || null,

                fileUrl: "",
                publicId: "",

                fileType: type,

                // ⭐ Actual editor content
                content: content,

                // ⭐ Created inside StudentVault
                isCreated: true,

                fileSize: Buffer.byteLength(content, "utf8"),

                isStarred: false,
                isTrashed: false
            });

            return res.status(201).json({
                message: "File created successfully",
                file
            });
        }

        // ==========================================
        // PDF / DOCX / PPTX / XLSX
        // Generate actual file
        // ==========================================

        let buffer;

        // ==========================================
        // PDF
        // ==========================================

        if (type === "PDF") {

            const chunks = [];

            const pdf = new PDFDocument();

            pdf.on("data", (chunk) => {
                chunks.push(chunk);
            });

            const pdfPromise = new Promise((resolve, reject) => {

                pdf.on("end", () => {
                    resolve(Buffer.concat(chunks));
                });

                pdf.on("error", reject);
            });

            pdf.fontSize(16).text(content, {
                align: "left"
            });

            pdf.end();

            buffer = await pdfPromise;
        }

        // ==========================================
        // DOCX
        // ==========================================

        else if (type === "DOCX") {

            const paragraphs = content
                .split("\n")
                .map((line) => new Paragraph(line));

            const document = new Document({
                sections: [
                    {
                        properties: {},
                        children: paragraphs
                    }
                ]
            });

            buffer = await Packer.toBuffer(document);
        }

        // ==========================================
        // PPTX
        // ==========================================

        else if (type === "PPTX") {

            const pptx = new PptxGenJS();

            const slide = pptx.addSlide();

            slide.addText(content, {
                x: 0.5,
                y: 0.5,
                w: 9,
                h: 6,
                fontSize: 20,
                breakLine: false,
                valign: "top"
            });

            buffer = await pptx.write({
                outputType: "nodebuffer"
            });
        }

        // ==========================================
        // XLSX
        // ==========================================

        else if (type === "XLSX") {

            const workbook = new ExcelJS.Workbook();

            const worksheet = workbook.addWorksheet("Sheet1");

            const rows = content.split("\n");

            rows.forEach((row) => {

                const columns = row.split(",");

                worksheet.addRow(columns);
            });

            buffer = await workbook.xlsx.writeBuffer();
        }

        // ==========================================
        // UPLOAD GENERATED FILE TO CLOUDINARY
        // ==========================================

        const uploadResult = await new Promise((resolve, reject) => {

            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "studentvault",
                    resource_type: "raw",
                    public_id: finalName.replace(/\.[^/.]+$/, "")
                },

                (error, result) => {

                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            uploadStream.end(buffer);
        });

        // ==========================================
        // SAVE GENERATED FILE TO MONGODB
        // ==========================================

        const file = await File.create({

            name: finalName,

            owner: req.user.userId,

            folder: folder || null,

            fileUrl: uploadResult.secure_url,

            publicId: uploadResult.public_id,

            fileType: type,

            // Keep original editor content too
            content: content,

            isCreated: true,

            fileSize: buffer.length,

            isStarred: false,

            isTrashed: false
        });

        res.status(201).json({
            message: "File created successfully",
            file
        });

    } catch (error) {

        console.error("Create file error:", error);

        res.status(500).json({
            message: "Failed to create file",
            error: error.message
        });
    }
};


// ==========================================
// OPEN FILE
// ==========================================
const openFile = async (req, res) => {
    try {
        console.log("OPEN FILE ID:", req.params.id);
        console.log("USER:", req.user);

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

        console.log("FILE FOUND:", file.name);
        console.log("FILE URL:", file.fileUrl);
        console.log("FILE CONTENT:", file.content);

        // ==========================================
        // CREATED FILE
        // ==========================================

        if (!file.fileUrl) {

            res.setHeader(
                "Content-Type",
                "text/plain; charset=utf-8"
            );

            res.setHeader(
                "Content-Disposition",
                `inline; filename="${file.name}"`
            );

            return res.send(file.content || "");
        }

        // ==========================================
        // UPLOADED CLOUDINARY FILE
        // ==========================================

        const response = await fetch(file.fileUrl);

if (!response.ok) {
    throw new Error(
        `Cloudinary returned ${response.status}`
    );
}

const buffer = Buffer.from(
    await response.arrayBuffer()
);

let contentType =
    response.headers.get("content-type") ||
    "application/octet-stream";

if (file.name.toLowerCase().endsWith(".pdf")) {
    contentType = "application/pdf";
}

res.setHeader(
    "Content-Type",
    contentType
);

res.setHeader(
    "Content-Disposition",
    `inline; filename="${file.name}"`
);

return res.send(buffer);

    } catch (error) {

        console.error("========== OPEN FILE ERROR ==========");
        console.error(error);
        console.error("Message:", error.message);
        console.error("=====================================");

        return res.status(500).json({
            message: "Unable to open file"
        });
    }
};

const handleOpen = async (file) => {
  try {
    const fileName = (file.name || "").toLowerCase();

    // ==========================================
    // TEXT / CODE FILES
    // ==========================================

    const textExtensions = [
      ".txt",
      ".md",
      ".json",
      ".csv",
      ".html",
      ".css",
      ".js",
      ".jsx",
      ".ts",
      ".tsx",
      ".c",
      ".cpp",
      ".java",
      ".py",
      ".sql",
    ];

    const isTextFile = textExtensions.some((ext) =>
      fileName.endsWith(ext)
    );

    if (isTextFile) {
      setPreviewFile(file);
      setOpenMenuId(null);
      return;
    }

    // ==========================================
    // PDF
    // ==========================================

    if (fileName.endsWith(".pdf")) {
  if (!file.fileUrl) {
    alert("File URL not available");
    return;
  }

  window.open(
    file.fileUrl,
    "_blank",
    "noopener,noreferrer"
  );

  setOpenMenuId(null);
  return;
}

    // ==========================================
    // IMAGES
    // ==========================================

    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".webp",
      ".gif",
    ];

    const isImageFile = imageExtensions.some((ext) =>
      fileName.endsWith(ext)
    );

    if (isImageFile) {
      if (!file.fileUrl) {
        alert("File URL not available");
        return;
      }

      window.open(
        file.fileUrl,
        "_blank",
        "noopener,noreferrer"
      );

      setOpenMenuId(null);
      return;
    }

    // ==========================================
    // OTHER FILES
    // DOCX / XLSX / PPTX / ZIP / RAR
    // ==========================================

    if (!file.fileUrl) {
      alert("File URL not available");
      return;
    }

    window.open(
      file.fileUrl,
      "_blank",
      "noopener,noreferrer"
    );

    setOpenMenuId(null);

  } catch (error) {
    console.error("Open file error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to open file"
    );
  }
};


// ==========================================
// DOWNLOAD FILE
// GET /api/files/:id/download
// ==========================================
const downloadFile = async (req, res) => {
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


        // ==========================================
// CREATED FILE
// ==========================================
if (!file.fileUrl) {
    res.setHeader(
        "Content-Type",
        "text/plain; charset=utf-8"
    );

    res.setHeader(
        "Content-Disposition",
        `inline; filename="${file.name}"`
    );

    return res.send(file.content || "");
}

        // ==========================================
        // CREATED TEXT / CODE FILE
        // ==========================================

        if (file.isCreated && !file.fileUrl) {
            const content = file.content || "";

            const contentTypes = {
                TXT: "text/plain",
                MD: "text/markdown",
                JSON: "application/json",
                CSV: "text/csv",
                HTML: "text/html",
                CSS: "text/css",
                JS: "text/javascript",
                JSX: "text/javascript",
                TS: "text/plain",
                TSX: "text/plain",
                C: "text/plain",
                CPP: "text/plain",
                JAVA: "text/plain",
                PY: "text/plain",
                SQL: "text/plain"
            };

            const contentType =
                contentTypes[file.fileType?.toUpperCase()] ||
                "text/plain";

            res.setHeader(
                "Content-Type",
                contentType
            );

            res.setHeader(
                "Content-Disposition",
                `attachment; filename="${file.name}"`
            );

            return res.send(content);
        }

        // ==========================================
        // CLOUDINARY FILE
        // ==========================================

        if (!file.fileUrl) {
            return res.status(404).json({
                message: "File URL not available"
            });
        }

        const response = await fetch(file.fileUrl);

        if (!response.ok) {
            throw new Error(
                `Cloudinary returned ${response.status}`
            );
        }

        const buffer = Buffer.from(
            await response.arrayBuffer()
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${file.name}"`
        );

        res.setHeader(
            "Content-Type",
            "application/octet-stream"
        );

        return res.send(buffer);

    } catch (error) {
        console.error("Download file error:", error);

        return res.status(500).json({
            message: "Failed to download file",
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
      message: "File moved to trash",
      file
    });

  } catch (error) {
    console.error("Move to trash error:", error);

    res.status(500).json({
      message: "Failed to move file to trash"
    });
  }
};


// ==========================================
// TOGGLE STAR FILE
// PATCH /api/files/:id/star
// ==========================================
const toggleStarFile = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await File.findOne({
      _id: id,
      owner: req.user.userId,
      isTrashed: false,
    });

    if (!file) {
      return res.status(404).json({
        message: "File not found",
      });
    }

    file.isStarred = !file.isStarred;

    await file.save();

    res.status(200).json({
      message: file.isStarred
        ? "File starred successfully"
        : "File unstarred successfully",
      file,
    });
  } catch (error) {
    console.error("Toggle star error:", error);

    res.status(500).json({
      message: "Failed to update star",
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
};
