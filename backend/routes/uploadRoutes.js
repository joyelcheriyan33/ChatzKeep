const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  uploadResume,
} = require("../controller/uploadController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  },
});

const upload = multer({
  storage,
});

router.post(
  "/resume",
  upload.single("resume"),
  uploadResume
);

module.exports = router;