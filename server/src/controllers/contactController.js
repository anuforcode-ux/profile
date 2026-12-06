import { Message } from '../models/Message.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message, website } = req.body;

  // Honeypot spam trap: bots filling hidden "website" field receive a benign 201 without DB write
  if (website && website.trim().length > 0) {
    return res.status(201).json({
      success: true,
      message: 'Message received.',
    });
  }

  const savedMessage = await Message.create({
    name,
    email,
    subject,
    message,
  });

  return res.status(201).json({
    success: true,
    message: 'Your message has been submitted successfully.',
    data: {
      id: savedMessage._id,
      createdAt: savedMessage.createdAt,
    },
  });
});
