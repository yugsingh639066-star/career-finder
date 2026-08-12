const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  skills: {
    type: [String],
    required: true
  },

  salary: {
    type: String,
    required: true
  },

  roadmap: {
    type: String,
    required: true
  }
});

const Career = mongoose.model("Career", careerSchema);

module.exports = Career;