const express = require('express');
const bodyParser = require('body-parser');
const practiceSetController = require('../controller/practiceSetController.js');
const multer = require("multer");
const router = express.Router();

router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: false }));

// Multer setup for handling file uploads
const uploader = multer({
  storage: multer.diskStorage({}),
  limits: { fileSize: 10 * 1024 * 1024 }, // Limit file size to 10 MB
}).single("pdf"); // Ensure we are dealing with a single PDF file

// Route for adding a practice set
router.post('/add/practiceset', uploader, (req, res) => {
  // Error handling for file upload failure
  if (req.fileValidationError) {
    return res.status(400).send({
      success: false,
      message: req.fileValidationError,
    });
  }
  practiceSetController.addPracticeSet(req, res);
});

// Route for getting all practice sets
router.get("/practicesets", async (req, res) => {
  practiceSetController.getPracticeSets(req, res);
});

// Route for editing a specific practice set
router.get("/practicesets/:id", async (req, res) => {
  practiceSetController.editPracticeSet(req, res);
});

// Route for updating a practice set
router.put("/update/practicesets/:id", (req, res, next) => {
  // Check if a PDF file is included in the request
  if (req.headers["content-type"]?.includes("multipart/form-data")) {
    // Use the upload middleware only when a PDF file is present
    uploader(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: "File upload error", error: err.message });
      }
      next(); // Proceed to the controller if no error
    });
  } else {
    next(); // Skip file upload and go to the controller
  }
}, async (req, res) => {
  try {
    await practiceSetController.updatePracticeSet(req, res);
  } catch (err) {
    console.error("Error in router:", err);
    res.status(500).send({ success: false, message: "Internal Server Error" });
  }
});

// Route for deleting a practice set
router.delete("/delete/practicesets/:id", async (req, res) => {
  practiceSetController.deletePracticeSet(req, res);
});

// User side routes
// _____________________________________________________________

router.get('/show/practicesets', (req, res) => {
  practiceSetController.getPdfs(req, res);
});

module.exports = router;
