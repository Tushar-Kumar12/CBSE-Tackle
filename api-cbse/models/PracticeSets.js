const mongoose = require("mongoose");
const timestamps = require('mongoose-timestamps')

const Schema = mongoose.Schema
const practiceSetsSchema = new Schema({
  class: { type: String, required: true },
  subject: { type: String, required: true },
  year: { type: String, required: true },
  pdf: { type: String, required: true }, // Path to the uploaded PDF
  createdAt: Date,
  updatedAt: Date
})
practiceSetsSchema.plugin( timestamps, { index: true })
module.exports = mongoose.model("PracticeSets", practiceSetsSchema);
