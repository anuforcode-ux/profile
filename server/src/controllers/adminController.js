import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Message } from '../models/Message.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const loginAdmin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username: username.toLowerCase() }).select(
    '+hashedPassword'
  );
  if (!admin) {
    throw new ApiError(401, 'Invalid username or password.');
  }

  const passwordValid = await admin.comparePassword(password);
  if (!passwordValid) {
    throw new ApiError(401, 'Invalid username or password.');
  }

  const token = jwt.sign(
    { sub: admin._id.toString(), role: admin.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

  res.status(200).json({
    success: true,
    token,
    admin: {
      id: admin._id.toString(),
      username: admin.username,
      role: admin.role,
    },
  });
});

export const getAdminProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    admin: req.admin,
  });
});

export const getAdminMessages = asyncHandler(async (_req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: messages.length,
    data: messages,
  });
});

export const markMessageRead = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true }
  );
  if (!message) {
    throw new ApiError(404, 'Message not found.');
  }
  res.status(200).json({ success: true, data: message });
});

export const deleteAdminMessage = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id);
  if (!message) {
    throw new ApiError(404, 'Message not found.');
  }
  res.status(200).json({ success: true, message: 'Message deleted successfully.' });
});
