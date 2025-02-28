const ImpQA = require("../models/ImpQA");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: "dgiqaqvzp",
  api_key: "787171182247753",
  api_secret: "ofybe6WK-pvXQ1nX5oyVUedrhUY",
});

async function addImpQA(req, res) {
  try {
    console.log(req.body, "req.body");

    // Agar PDF file upload ki gayi hai toh Cloudinary par upload karo
    if (req.file) {
      // Validate file type (only allow PDFs)
      if (req.file.mimetype !== 'application/pdf') {
        return res.status(400).send({
          success: false,
          message: "Invalid file type. Only PDF files are allowed.",
        });
      }

      // Upload the file to Cloudinary (raw type for PDFs)
      const upload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "auto",  // Use 'auto' instead of 'raw' for better handling
        folder: "imp_question_answer",
        overwrite: true,
        use_filename: true,  // Keep the original filename
        unique_filename: false,  // Prevent random renaming
        format: "pdf", // Ensure it's served as a PDF
        content_disposition: "inline"  // Force browser to open PDF instead of download
      });

      // Save the secure URL of the uploaded PDF in the request body
      req.body.pdf = upload.secure_url;
    } else {
      return res.status(400).send({
        success: false,
        message: "No PDF file uploaded.",
      });
    }

    // Create a new ImpQA document
    let impQA = new ImpQA(req.body);

    // Save the ImpQA to the database
    await impQA.save();

    res.status(200).send({
      success: true,
      message: "Important Question Set Saved Successfully",
      data: impQA,
    });
  } catch (err) {
    console.error("Error in addImpQA:", err);

    res.status(500).send({
      success: false,
      message: "Failed to save important question set",
      error: err.message,
    });
  }
}

const getImpQAs = async (req, res) => {
  try {
    const { search, class: classFilter, page = 1, limit = 10 } = req.query; // Get query parameters

    let filter = {};

    // Apply search filter by subject if provided
    if (search) {
      filter.subject = { $regex: search, $options: "i" };
    }

    // Apply class filter if provided
    if (classFilter) {
      filter.class = classFilter;
    }

    // Convert page and limit to numbers
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    // Calculate the number of practice sets to skip
    const skip = (pageNum - 1) * limitNum;

    // Fetch important question sets with pagination
    const impQAs = await ImpQA.find(filter).skip(skip).limit(limitNum);

    // Get total count of important question sets for pagination
    const totalCount = await ImpQA.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limitNum);

    res.json({
      data: impQAs,
      totalPages: totalPages,
      currentPage: pageNum,
      totalCount: totalCount,
    });
  } catch (error) {
    console.error("Error fetching important question sets:", error);
    res.status(500).json({ message: "Failed to fetch important question sets", error });
  }
};

async function editImpQA(req, res) {
  try {
    const { id } = req.params;
    const impQA = await ImpQA.findOne({ _id: id });

    if (!impQA) {
      return res.status(404).json({ message: "Important Question Set not found" });
    }

    res.status(200).json({ data: impQA });
  } catch (error) {
    console.error("Error fetching important question set:", error);
    res.status(500).json({ message: "Failed to fetch important question set" });
  }
}

async function updateImpQA(req, res) {
  try {
    const { id } = req.params;
    console.log(req.body, "req.body");

    // 🛠 Find important question set by ID
    const impQA = await ImpQA.findById(id);
    if (!impQA) {
      return res.status(404).send({
        success: false,
        message: "Important question set not found",
      });
    }

    // ✅ Agar naya PDF file aaya hai toh pehle purana delete karo
    if (req.file) {
      if (impQA.pdfPublicId && impQA.pdfPublicId.trim() !== "") {
        await cloudinary.uploader.destroy(impQA.pdfPublicId, { resource_type: "raw" });
      }

      // ✅ Naya PDF "imp_qa" folder me upload karo
      const upload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "auto",  // Use 'auto' instead of 'raw' for better handling
        folder: "imp_question_answer",
        overwrite: true,
        use_filename: true,  // Keep the original filename
        unique_filename: false,  // Prevent random renaming
        format: "pdf", // Ensure it's served as a PDF
        content_disposition: "inline"  // Force browser to open PDF instead of download
      });

      // ✅ PDF ka secure URL & public ID update karo
      impQA.pdf = upload.secure_url;
      impQA.pdfPublicId = upload.public_id;
    }

    // ✅ Update other fields (class, subject, year)
    if (req.body.class) impQA.class = req.body.class;
    if (req.body.subject) impQA.subject = req.body.subject;
    if (req.body.year) impQA.year = req.body.year;

    // ✅ Database me update save karo
    await impQA.save();

    res.status(200).send({ 
      success: true, 
      message: "Important Question Set Updated Successfully",
      data: impQA,
    });
  } catch (err) {
    console.error("Error in updateImpQA:", err);

    res.status(500).send({
      success: false,
      message: "Failed to update important question set",
      error: err.message,
    });
  }
}

async function deleteImpQA(req, res) {
  try {
    const { id } = req.params;

    // 🛠 Find important question set by ID
    const impQA = await ImpQA.findById(id);
    if (!impQA) {
      return res.status(404).send({
        success: false,
        message: "Important question set not found",
      });
    }

    // ✅ Cloudinary PDF delete karega (agar available ho)
    if (impQA.pdfPublicId && impQA.pdfPublicId.trim() !== "") {
      try {
        await cloudinary.uploader.destroy(impQA.pdfPublicId, { resource_type: "raw" });
        console.log("✅ PDF deleted from Cloudinary:", impQA.pdfPublicId);
      } catch (cloudinaryError) {
        console.error("⚠️ Error deleting PDF from Cloudinary:", cloudinaryError);
      }
    }

    // ✅ Important question set delete karo DB se
    await ImpQA.findByIdAndDelete(id);

    // ✅ Success response send karo
    res.status(200).send({
      success: true,
      message: "Important Question Set and associated PDF deleted successfully",
    });

  } catch (err) {
    console.error("❌ Error in deleteImpQA:", err);
    res.status(500).send({
      success: false,
      message: "Failed to delete important question set",
      error: err.message,
    });
  }
}

// User side controller
// __________________________________________________________

async function getPdfs(req, res) {
  try {
    const { subject, class: classParam } = req.query; // Extract query parameters

    if (!subject || !classParam) {
      return res.status(400).json({ message: "Subject and class are required." });
    }

    // Ensure array values even if params are empty
    const classLevels = classParam.split(",");
    const subjects = subject.split(",");

    // Query the database for important question sets based on class and subject
    const impQAs = await ImpQA.find({
      class: { $in: classLevels },
      subject: { $in: subjects },
    });

    if (impQAs.length === 0) {
      return res.status(404).json({ message: "No important question sets found for this class and subject." });
    }

    // Respond with the raw data (no mapping)
    res.status(200).json({ data: impQAs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong while fetching important question sets." });
  }
}

module.exports = {
  addImpQA,
  getImpQAs,
  editImpQA,
  updateImpQA,
  deleteImpQA,
  // User side function
  getPdfs,
};
