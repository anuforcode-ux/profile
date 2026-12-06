import { Skill } from '../models/Skill.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSkills = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }

  const skills = await Skill.find(filter).sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: skills.length, data: skills });
});

export const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: skill });
});

export const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!skill) {
    throw new ApiError(404, 'Skill not found.');
  }
  res.status(200).json({ success: true, data: skill });
});

export const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    throw new ApiError(404, 'Skill not found.');
  }
  res.status(200).json({ success: true, message: 'Skill deleted successfully.' });
});
