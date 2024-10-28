const mongoose = require('mongoose');

// Reply Schema
const replySchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

// Comment Schema
const commentSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  replies: [replySchema], // Nested replies schema
  createdAt: { type: Date, default: Date.now }
});

// Document Schema
const DocumentSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    publisher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    fileUrl: {
      type: String, // URL to the file location
      required: true
    },
    school: {
      type: String, // Name of the selected school
      required: true
    },
    department: {
      type: String, // Name of the selected department
      required: true
    },
    levels: [String], // E.g. Yr1, Yr2, Yr3, etc.
    isTestPaper: {
      type: Boolean,
      default: false
    },
    isCourseContent: {
      type: Boolean,
      default: false
    },
    fileHash: { type: String, required: true, unique: true },
    // Metadata for contributors
    contributors: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        role: String // E.g., "Publisher", "Collaborator", "Contributor"
      }
    ],
    supportingDocuments: [{
      file: Buffer, // File data
      addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      addedAt: Date
    }],
    datePublished: {
      type: Date,
      default: Date.now
    },
    commentsCount: { // New field to track the number of comments
      type: Number,
      default: 0
    },
    contributorsCount: { // New field to track the number of contributors
      type: Number,
      default: 0
    }
  });
  
  // Create a model from the schema
  const Document = mongoose.model('Document', DocumentSchema);

// Comment Model (optional)
const Comment = mongoose.model('Comment', commentSchema);

// Reply Model (optional)
const Reply = mongoose.model('Reply', replySchema);

// Exporting the models
module.exports = {
  Document,
  Comment,
  Reply
};
