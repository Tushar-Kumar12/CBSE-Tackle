const express = require('express');
const bodyParser = require('body-parser');
const impQAController = require('../controller/impQAController.js');
const multer = require("multer");
const router = express.Router();

router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: false }));

// Multer setup for handling file uploads
const uploader = multer({
  storage: multer.diskStorage({}),
  limits: { fileSize: 10 * 1024 * 1024 }, // Limit file size to 10 MB
}).single("pdf"); // Ensure we are dealing with a single PDF file

// Route for adding an important question
router.post('/add/impquestions', uploader, (req, res) => {
  // Error handling for file upload failure
  if (req.fileValidationError) {
    return res.status(400).send({
      success: false,
      message: req.fileValidationError,
    });
  }
  impQAController.addImpQA(req, res);
});

// Route for getting all important questions
router.get("/impquestions", async (req, res) => {
  impQAController.getImpQAs(req, res);
});

// Route for editing a specific important question
router.get("/impquestions/:id", async (req, res) => {
  impQAController.editImpQA(req, res);
});

// Route for updating an important question
router.put("/update/impquestions/:id", (req, res, next) => {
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
    await impQAController.updateImpQA(req, res);
  } catch (err) {
    console.error("Error in router:", err);
    res.status(500).send({ success: false, message: "Internal Server Error" });
  }
});

// Route for deleting an important question
router.delete("/delete/impquestions/:id", async (req, res) => {
  impQAController.deleteImpQA(req, res);
});

// User side routes
// _____________________________________________________________

router.get('/show/impquestions', (req, res) => {
  impQAController.getPdfs(req, res);
});

module.exports = router;
