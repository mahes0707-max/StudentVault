# 🎓 StudentVault

> A Full Stack Student File and Resource Management Platform

StudentVault is a full-stack web application designed to help students organize, manage, and access their academic and personal files in one place.

Students often deal with notes, PDFs, assignments, resumes, project files, and other resources. Managing all these files across different locations can become difficult. StudentVault was built to provide a centralized platform where users can upload, organize, manage, and access their files and folders efficiently.

---

## ✨ Features

### 📁 Folder Management

- Create folders
- Rename folders
- Delete folders
- Upload files into folders
- Star and unstar folders
- View starred folders

### 📄 File Management

- Upload files
- Create files
- Rename files
- View files
- Download files
- Organize files into folders
- List view and Grid view
- Move files to Trash
- Restore files from Trash
- Permanently delete files

### ⭐ Starred Section

- Star important files
- Unstar files
- Star important folders
- Unstar folders
- View all starred files and folders in one place
- Remove files and folders from the starred section

### 🕒 Recent Section

Recently accessed files can be displayed in the Recent section, making it easier for users to quickly access files they frequently use.

### 🗑️ Trash Management

- Move files to Trash
- Restore deleted files
- Permanently delete files

### 🔐 Authentication

- User registration
- User login
- JWT authentication
- Protected API routes
- User-specific files and folders

### 📱 User Interface

- Responsive design
- Modern dashboard UI
- List view
- Grid view
- File and folder management actions
- Dark-themed interface

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript
- Tailwind CSS
- Axios
- Lucide React Icons

### Backend

- Node.js
- Express.js
- REST API

### Database

- MongoDB
- Mongoose

### Authentication

- JWT (JSON Web Token)

### Cloud Storage

- Cloudinary

---

## 📂 Project Structure

```text
StudentVault/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── files/
│   │   │   ├── folders/
│   │   │   ├── starred/
│   │   │   ├── recent/
│   │   │   ├── trash/
│   │   │   ├── profile/
│   │   │   ├── settings/
│   │   │   └── ...
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MyFiles.jsx
│   │   │   ├── Folders.jsx
│   │   │   ├── Starred.jsx
│   │   │   ├── Recent.jsx
│   │   │   ├── Trash.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── fileService.js
│   │   │   ├── folderService.js
│   │   │   └── ...
│   │   │
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   ├── fileController.js
│   │   ├── folderController.js
│   │   └── ...
│   │
│   ├── models/
│   │   ├── File.js
│   │   ├── Folder.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── fileRoutes.js
│   │   ├── folderRoutes.js
│   │   └── ...
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── config/
│   │   └── cloudinary.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
