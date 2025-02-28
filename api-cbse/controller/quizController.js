const Quiz = require("../models/Quizes");
const mongoose = require('mongoose');

// Add a new quiz
const addQuiz = async (req, res) => {
  try {
    const { class: className, subject, questions, totalMarks, time } = req.body;

    const newQuiz = new Quiz({
      class: className,
      subject,
      questions,
      totalMarks: totalMarks || 0,  // If totalMarks is provided, use it, otherwise set to 0
      time: time || "",  // Save the time exactly as a string
    });

    await newQuiz.save();
    res.status(201).json({ message: "Quiz added successfully!", quiz: newQuiz });
  } catch (error) {
    console.error("Error adding quiz:", error);
    res.status(500).json({ message: "Failed to add quiz", error });
  }
};


// Get all quizzes or filter by class and subject
const getQuizzes = async (req, res) => {
  try {
    const { search, class: classFilter, page = 1, limit = 10 } = req.query; // Get search, class, page, and limit from query parameters

    // Build the filter
    let filter = {};

    // Apply search filter by subject if search query is provided
    if (search) {
      filter.subject = { $regex: search, $options: "i" }; // Case-insensitive search by subject
    }

    // Apply class filter if class query is provided
    if (classFilter) {
      filter.class = classFilter; // Filter by class
    }

    // Convert page and limit to numbers
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    // Calculate the number of quizzes to skip
    const skip = (pageNum - 1) * limitNum;

    // Fetch quizzes based on the filter, skip and limit
    const quizzes = await Quiz.find(filter)
      .skip(skip)
      .limit(limitNum);

    // Get the total count of quizzes for pagination purposes
    const totalCount = await Quiz.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limitNum); // Calculate total pages

    // Send the response with pagination data
    res.json({
      data: quizzes,
      totalPages: totalPages,
      currentPage: pageNum,
      totalCount: totalCount
    });
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    res.status(500).json({ message: "Failed to fetch quizzes", error });
  }
};

const editQuiz = async (req, res) => {
  const { id } = req.params;

  // Check if quizId is a valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid quiz ID" });
  }

  try {
    // Find the quiz by ID
    const quiz = await Quiz.findOne({_id: id});

    // If quiz is not found
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    // Send the found quiz data
    res.status(200).json(quiz);
  } catch (error) {
    console.error("Error fetching quiz:", error);
    res.status(500).json({ message: "Failed to fetch quiz", error });
  }
};


// Update a quiz by ID
const updateQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { class: className, subject, time, totalMarks, questions } = req.body;

    // Ensure that questions have marks, if not, set them to a default value of 2.5
    if (questions && Array.isArray(questions)) {
      questions.forEach((question) => {
        if (question.marks === undefined) {
          question.marks = 2.5; // Default marks if not provided
        }
      });
    }

    // Update the quiz with the provided data
    const updatedQuiz = await Quiz.findByIdAndUpdate(
      id,
      { 
        class: className, 
        subject, 
        time, 
        totalMarks, 
        questions 
      },
      { new: true } // This returns the updated document
    );

    // If the quiz wasn't found
    if (!updatedQuiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    // Send success response with updated quiz data
    res.status(200).json({ message: "Quiz updated successfully!", quiz: updatedQuiz });
  } catch (error) {
    console.error("Error updating quiz:", error);
    res.status(500).json({ message: "Failed to update quiz", error });
  }
};

// Delete a quiz by ID
const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedQuiz = await Quiz.findByIdAndDelete(id);

    if (!deletedQuiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.status(200).json({ message: "Quiz deleted successfully!" });
  } catch (error) {
    console.error("Error deleting quiz:", error);
    res.status(500).json({ message: "Failed to delete quiz", error });
  }
};

//for users
//__________________________________________________
//for class 10
async function getQuizes(req, res) {
  try {
    const { subject, class: classParam } = req.query; // Extract query parameters

    if (!subject || !classParam) {
      return res.status(400).json({ message: "Subject and class are required." });
    }

    // Query the database for quizzes based on the subject and class
    const quizzes = await Quiz.find({
      subject: subject, // Match subject
      class: classParam, // Match class
    });

    if (quizzes.length === 0) {
      return res.status(404).json({ message: "No quizzes found for this class and subject." });
    }

    // Respond with the fetched quizzes
    res.status(200).json({ quizzes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong while fetching quizzes." });
  }
}

module.exports = {
  addQuiz,
  getQuizzes,
  editQuiz,
  updateQuiz,
  deleteQuiz,
  //for users
  //_____________
  getQuizes,
  

};
