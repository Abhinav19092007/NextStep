const mongoose = require('mongoose');

const roadmapStepSchema = new mongoose.Schema({
  stepNumber: {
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
    type: String,
    default: ''
  },
  resources: [{
    title: String,
    url: String,
    type: {
      type: String,
      enum: ['course', 'book', 'video', 'article', 'certification']
    }
  }],
  skills: [{
    type: String
  }]
});

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Career title is required'],
    trim: true
  },
  icon: {
    type: String,
    default: '💼'
  },
  category: {
    type: String,
    required: true,
    enum: ['engineering', 'medical', 'business', 'creative', 'academic']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  shortDescription: {
    type: String,
    maxlength: 150
  },
  requiredQualifications: [{
    type: String
  }],
  preferredQualifications: [{
    type: String
  }],
  skills: [{
    name: String,
    importance: {
      type: String,
      enum: ['essential', 'important', 'nice-to-have'],
      default: 'important'
    }
  }],
  jobRoles: [{
    title: String,
    description: String,
    avgSalary: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'INR'
      }
    }
  }],
  industries: [{
    type: String
  }],
  roadmap: [roadmapStepSchema],
  marketDemand: {
    type: String,
    enum: ['high', 'medium', 'low', 'emerging'],
    default: 'medium'
  },
  growthOutlook: {
    type: String,
    enum: ['excellent', 'good', 'stable', 'declining'],
    default: 'good'
  },
  avgSalary: {
    entry: Number,
    mid: Number,
    senior: Number,
    currency: {
      type: String,
      default: 'INR'
    }
  },
  workEnvironments: [{
    type: String,
    enum: ['office', 'remote', 'hybrid', 'field', 'laboratory', 'hospital', 'flexible']
  }],
  tags: [{
    type: String
  }],
  relatedCareers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Career'
  }],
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

// Index for search
careerSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Update timestamp
careerSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Career', careerSchema);