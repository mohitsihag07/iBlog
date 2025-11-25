// backend/middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// target directory (relative to backend project root)
const UPLOAD_DIR = path.join(__dirname, "..", "uploads", "blogs");

// ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/blogs/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png", "image/jpeg", "image/jpg"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG/JPEG/PNG images are allowed"));
};

module.exports = multer({ storage, fileFilter });
