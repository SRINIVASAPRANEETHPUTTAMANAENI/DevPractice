const mongoose = require('mongoose');

// Define a separate schema for the file object
const FileSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  filename: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
}, { _id: false });

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  section: {
    type: String,
    required: true,
    enum: ['uiux', 'frontend', 'backend', 'fullstack'],
  },
  techStack: {
    type: [String],
    required: true,
  },
  figmaLink: {
    type: String,
    trim: true,
    default: null,
  },
  githubUrl: {
    type: String,
    trim: true,
    default: null,
  },
  liveUrl: {
    type: String,
    trim: true,
    default: null,
  },
  referenceLink: {
    type: String,
    trim: true,
    default: null,
  },
  referencedAuthorId: { // This is the new field
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  thumbnail: {
    type: String,
    trim: true,
    required: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  likes: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'User',
    default: [],
  },
  views: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;