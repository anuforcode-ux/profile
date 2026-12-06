import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication token is required.');
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new ApiError(401, 'Authentication token is missing.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw new ApiError(401, 'Invalid or expired authentication token.');
  }

  const admin = await Admin.findById(decoded.sub);
  if (!admin) {
    throw new ApiError(401, 'Authenticated administrator account no longer exists.');
  }

  req.admin = {
    id: admin._id.toString(),
    username: admin.username,
    role: admin.role,
  };

  next();
});

export function requireAdmin(req, _res, next) {
  if (!req.admin || req.admin.role !== 'admin') {
    return next(new ApiError(403, 'Administrator privileges are required.'));
  }
  return next();
}
