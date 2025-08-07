const multer=require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/claims")); // ✅ Make sure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const isPDF = file.mimetype === "application/pdf";
    isPDF ? cb(null, true) : cb(new Error("Only PDF files allowed"));
  },
});

module.exports={upload}