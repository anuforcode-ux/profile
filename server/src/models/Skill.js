import mongoose from 'mongoose';

export const SKILL_CATEGORIES = ['Programming', 'Frontend', 'Backend', 'Database', 'Other'];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: [60, 'Skill name cannot exceed 60 characters'],
    },
    category: {
      type: String,
      enum: SKILL_CATEGORIES,
      required: [true, 'Skill category is required'],
      index: true,
    },
    proficiencyLevel: {
      type: String,
      trim: true,
      default: undefined,
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

skillSchema.index({ name: 1, category: 1 }, { unique: true });

export const Skill = mongoose.model('Skill', skillSchema);
