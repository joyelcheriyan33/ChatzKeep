exports.uploadResume = async (req, res) => {
  try {
    res.status(200).json({
      message: "Resume Uploaded Successfully",
      file: req.file.filename,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};