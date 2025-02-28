const express = require("express");
const { addQuiz, getQuizzes, editQuiz, updateQuiz, deleteQuiz, getQuizes,  } = require("../controller/quizController");

const router = express.Router();

// Add a new quiz
router.post("/add/quizes", addQuiz);

// Get all quizzes or filter by class and subject
router.get("/quizzes", getQuizzes);

// Get a single quiz by ID
router.get("/edit/quiz/:id", editQuiz);

// Update a quiz by ID
router.put("/update/quiz/:id", updateQuiz);

// Delete a quiz by ID
router.delete("/delete/quiz/:id", deleteQuiz);

//for users 
//___________________________
router.get("/show/quizzes", getQuizes)


module.exports = router;
