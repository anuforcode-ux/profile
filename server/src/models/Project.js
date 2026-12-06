import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full Stack',
  'Software Development',
  'Other',
];

export const PROJECT_STATUSES = ['Completed', 'In Progress', 'Concept', 'Upcoming'];

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    problemStatement: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1200, 'Problem statement cannot exceed 1200 characters'],
    },
    solution: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1200, 'Solution cannot exceed 1200 characters'],
    },
    myContribution: {
      type: String,
      trim: true,
      default: '',
      maxlength: [800, 'Contribution cannot exceed 800 characters'],
    },
    technologies: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      default: 'Other',
      index: true,
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '[GITHUB_REPOSITORY_PLACEHOLDER]',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '[LIVE_DEMO_PLACEHOLDER]',
    },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: 'In Progress',
    },
    implementedFeatures: {
      type: [String],
      default: [],
    },
    upcomingFeatures: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

export const Project = mongoose.model('Project', projectSchema);
