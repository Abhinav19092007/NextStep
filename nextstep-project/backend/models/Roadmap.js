const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  url: {
    type: String
  },
  type: {
    type: String,
    enum: ['course', 'book', 'video', 'article', 'certification', 'project', 'internship'],
    required: true
  },
  platform: {
    type: String
  },
  duration: {
    type: String
  },
  isFree: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5
  }
});

const milestoneSchema = new mongoose.Schema({
  order: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: String
  },
  resources: [resourceSchema],
  skills: [{
    type: String
  }],
  deliverables: [{
    type: String
  }],
  isCompleted: {
    type: Boolean,
    default: false
  }
});

const roadmapSchema = new mongoose.Schema({
  career: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Career',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  totalDuration: {
    type: String
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  prerequisites: [{
    type: String
  }],
  milestones: [milestoneSchema],
  tips: [{
    type: String
  }],
  commonMistakes: [{
    type: String
  }],
  successStories: [{
    name: String,
    role: String,
    story: String,
    linkedinUrl: String
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp
roadmapSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Roadmap', roadmapSchema);