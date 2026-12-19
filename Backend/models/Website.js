const mongoose = require("mongoose");

const websiteSchema = new mongoose.Schema({
  websiteUrl: {
    type: String,
    required: true,
    trim: true,
  },
});

const Website = mongoose.model("website", websiteSchema);

module.exports = Website;
