const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamps");

const quizSchema = new mongoose.Schema({
  class: { type: String, required: true }, // Class for which the quiz is created
  time: {
    type: String,
    validate: {
      validator: function (v) {
        // Allow empty values or valid time formats
        return !v || /^\d+( minutes| seconds| hours)$/.test(v);
      },
      message: "Time must be in a valid format like '15 minutes', '900 seconds', or '1 hour'.",
    },
  }, // Optional time field
  subject: { type: String, required: true }, // Subject of the quiz
  questions: [
    {
      question: { type: String, required: true }, // Question text
      options: [{ type: String, required: true }], // Array of answer options
      correctAnswer: { type: String, required: true }, // Correct answer text
      solution: { type: String, required: true }, // Explanation or solution for the correct answer
      marks: { type: Number }, // Marks for each question (optional, no default)
    },
  ],
  totalMarks: { type: Number, default: 0 }, // Total marks for the quiz (calculated from question marks)
});

// Add createdAt and updatedAt automatically
quizSchema.plugin(timestamps, { index: true });

// Pre-save hook to calculate totalMarks
// quizSchema.pre('save', function (next) {
//   this.totalMarks = this.questions.reduce((sum, question) => {
//     return sum + (question.marks || 0); // If marks are not provided, ignore the question
//   }, 0);
//   next();
// });

module.exports = mongoose.model("Quizzes", quizSchema);
