import { Achievement } from '../models/Achievement.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAchievements = asyncHandler(async (_req, res) => {
  const achievements = await Achievement.find().sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: achievements.length, data: achievements });
});

export const createAchievement = asyncHandler(async (req, res) => {
  const achievement = await Achievement.create(req.body);
  res.status(201).json({ success: true, data: achievement });
});

export const updateAchievement = asyncHandler(async (req, res) => {
  const achievement = await Achievement.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!achievement) {
    throw new ApiError(404, 'Achievement not found.');
  }
  res.status(200).json({ success: true, data: achievement });
});

export const deleteAchievement = asyncHandler(async (req, res) => {
  const achievement = await Achievement.findByIdAndDelete(req.params.id);
  if (!achievement) {
    throw new ApiError(404, 'Achievement not found.');
  }
  res.status(200).json({ success: true, message: 'Achievement deleted successfully.' });
});
