import mongoose from 'mongoose';

export const ACHIEVEMENT_CATEGORIES = [
  'Certification',
  'Coursework',
  'Hackathon',
  'Competition',
  'Other',
];

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Achievement title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [800, 'Description cannot exceed 800 characters'],
    },
    organization: {
      type: String,
      trim: true,
      default: '[ORGANIZATION PLACEHOLDER]',
      maxlength: [120, 'Organization cannot exceed 120 characters'],
    },
    category: {
      type: String,
      enum: ACHIEVEMENT_CATEGORIES,
      default: 'Certification',
    },
    date: {
      type: String,
      trim: true,
      default: '[DATE PLACEHOLDER]',
      maxlength: [60, 'Date string cannot exceed 60 characters'],
    },
    verificationUrl: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
