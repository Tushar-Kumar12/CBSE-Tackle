const PracticeSets = require("../models/PracticeSets");
const cloudinary = require("cloudinary").v2;


cloudinary.config({
  cloud_name: "dgiqaqvzp",
  api_key: "787171182247753",
  api_secret: "ofybe6WK-pvXQ1nX5oyVUedrhUY",
});

async function addPracticeSet(req, res) {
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
        folder: "practice_sets",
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

    // Create a new practice set document
    let practiceSet = new PracticeSets(req.body);

    // Save the practice set to the database
    await practiceSet.save();

    res.status(200).send({
      success: true,
      message: "Practice Set Saved Successfully",
      data: practiceSet,
    });
  } catch (err) {
    console.error("Error in addPracticeSet:", err);

    res.status(500).send({
      success: false,
      message: "Failed to save practice set",
      error: err.message,
    });
  }
}

const getPracticeSets = async (req, res) => {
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

    // Fetch practice sets with pagination
    const practiceSets = await PracticeSets.find(filter).skip(skip).limit(limitNum);

    // Get total count of practice sets for pagination
    const totalCount = await PracticeSets.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limitNum);

    res.json({
      data: practiceSets,
      totalPages: totalPages,
      currentPage: pageNum,
      totalCount: totalCount,
    });
  } catch (error) {
    console.error("Error fetching practice sets:", error);
    res.status(500).json({ message: "Failed to fetch practice sets", error });
  }
};


async function editPracticeSet(req,res) {
  try {
    const { id } = req.params;
    const practiceSet = await PracticeSets.findOne({ _id: id });

    if (!practiceSet) {
      return res.status(404).json({ message: "Practice Set not found" });
    }

    res.status(200).json({ data: practiceSet });
  } catch (error) {
    console.error("Error fetching practice set:", error);
    res.status(500).json({ message: "Failed to fetch practice set" });
  }
}

async function updatePracticeSet(req, res) {
  try {
    const { id } = req.params;
    console.log(req.body, "req.body");

    // 🛠 Find practice set by ID
    const practiceSet = await PracticeSets.findById(id);
    if (!practiceSet) {
      return res.status(404).send({
        success: false,
        message: "Practice set not found",
      });
    }

    // ✅ Agar naya PDF file aaya hai toh pehle purana delete karo
    if (req.file) {
      if (practiceSet.pdfPublicId && practiceSet.pdfPublicId.trim() !== "") {
        await cloudinary.uploader.destroy(practiceSet.pdfPublicId, { resource_type: "raw" });
      }

      // ✅ Naya PDF "practice_sets" folder me upload karo
      const upload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "auto",  // Use 'auto' instead of 'raw' for better handling
        folder: "practice_sets",
        overwrite: true,
        use_filename: true,  // Keep the original filename
        unique_filename: false,  // Prevent random renaming
        format: "pdf", // Ensure it's served as a PDF
        content_disposition: "inline"  // Force browser to open PDF instead of download
    });

      // ✅ PDF ka secure URL & public ID update karo
      practiceSet.pdf = upload.secure_url;
      practiceSet.pdfPublicId = upload.public_id;
    }

    // ✅ Update other fields (class, subject, year)
    if (req.body.class) practiceSet.class = req.body.class;
    if (req.body.subject) practiceSet.subject = req.body.subject;
    if (req.body.year) practiceSet.year = req.body.year;

    // ✅ Database me update save karo
    await practiceSet.save();

    res.status(200).send({ 
      success: true, 
      message: "Practice Set Updated Successfully",
      data: practiceSet,
    });
  } catch (err) {
    console.error("Error in updatePracticeSet:", err);

    res.status(500).send({
      success: false,
      message: "Failed to update practice set",
      error: err.message,
    });
  }
}

async function deletePracticeSet(req, res) {
  try {
    const { id } = req.params;

    // 🛠 Find practice set by ID
    const practiceSet = await PracticeSets.findById(id);
    if (!practiceSet) {
      return res.status(404).send({
        success: false,
        message: "Practice set not found",
      });
    }

    // ✅ Cloudinary PDF delete karega (agar available ho)
    if (practiceSet.pdfPublicId && practiceSet.pdfPublicId.trim() !== "") {
      try {
        await cloudinary.uploader.destroy(practiceSet.pdfPublicId, { resource_type: "raw" });
        console.log("✅ PDF deleted from Cloudinary:", practiceSet.pdfPublicId);
      } catch (cloudinaryError) {
        console.error("⚠️ Error deleting PDF from Cloudinary:", cloudinaryError);
      }
    }

    // ✅ Practice set delete karo DB se
    await PracticeSets.findByIdAndDelete(id);

    // ✅ Success response send karo
    res.status(200).send({
      success: true,
      message: "Practice Set and associated PDF deleted successfully",
    });

  } catch (err) {
    console.error("❌ Error in deletePracticeSet:", err);
    res.status(500).send({
      success: false,
      message: "Failed to delete practice set",
      error: err.message,
    });
  }
}

//user side controller
//__________________________________________________________

async function getPdfs(req, res) {
  try {
    const { subject, class: classParam } = req.query; // Extract query parameters

    if (!subject || !classParam) {
      return res.status(400).json({ message: "Subject and class are required." });
    }

    // Ensure array values even if params are empty
    const classLevels = classParam.split(",");
    const subjects = subject.split(",");

    // Query the database for practice sets based on class and subject
    const practiceSets = await PracticeSets.find({
      class: { $in: classLevels },
      subject: { $in: subjects },
    });

    if (practiceSets.length === 0) {
      return res.status(404).json({ message: "No practice sets found for this class and subject." });
    }
console.log(practiceSets)
    // Respond with the raw data (no mapping)
    res.status(200).json({ data: practiceSets });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong while fetching practice sets." });
  }
}


module.exports = {
   addPracticeSet,
   getPracticeSets,
   editPracticeSet,
   updatePracticeSet,
   deletePracticeSet,
   //user side function 
   //___________________________
   getPdfs,
};
