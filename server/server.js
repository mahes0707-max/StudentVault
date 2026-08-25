const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.json({
        message: "StudentVault Backend is running 🚀"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const authRoutes = require("./src/routes/authRoutes");
app.use("/api/auth", authRoutes);
const userRoutes = require("./src/routes/userRoutes");
app.use("/api/users", userRoutes);
const folderRoutes = require("./src/routes/folderRoutes");
app.use("/api/folders", folderRoutes);

const fileRoutes = require("./src/routes/fileRoutes");
app.use("/api/files", fileRoutes);

const settingsRoutes = require("./src/routes/settingsRoutes");
app.use("/api/settings", settingsRoutes);