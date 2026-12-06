import { z } from 'zod';
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from '../models/Project.js';
import { SKILL_CATEGORIES } from '../models/Skill.js';
import { ACHIEVEMENT_CATEGORIES } from '../models/Achievement.js';

export const projectSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(120),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(1000),
  problemStatement: z.string().trim().max(1200).optional().default(''),
  solution: z.string().trim().max(1200).optional().default(''),
  myContribution: z.string().trim().max(800).optional().default(''),
  technologies: z.array(z.string().trim().min(1)).optional().default([]),
  category: z.enum(PROJECT_CATEGORIES).optional().default('Other'),
  image: z.string().trim().max(500).optional().default(''),
  githubUrl: z.string().trim().max(500).optional().default('[GITHUB_REPOSITORY_PLACEHOLDER]'),
  liveUrl: z.string().trim().max(500).optional().default('[LIVE_DEMO_PLACEHOLDER]'),
  status: z.enum(PROJECT_STATUSES).optional().default('In Progress'),
  implementedFeatures: z.array(z.string().trim().min(1)).optional().default([]),
  upcomingFeatures: z.array(z.string().trim().min(1)).optional().default([]),
});

export const projectUpdateSchema = projectSchema.partial();

export const skillSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required').max(60),
  category: z.enum(SKILL_CATEGORIES),
  proficiencyLevel: z.string().trim().max(40).optional(),
});

export const skillUpdateSchema = skillSchema.partial();

export const achievementSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(140),
  description: z.string().trim().max(800).optional().default(''),
  organization: z.string().trim().max(120).optional().default('[ORGANIZATION PLACEHOLDER]'),
  category: z.enum(ACHIEVEMENT_CATEGORIES).optional().default('Certification'),
  date: z.string().trim().max(60).optional().default('[DATE PLACEHOLDER]'),
  verificationUrl: z.string().trim().max(500).optional().default(''),
});

export const achievementUpdateSchema = achievementSchema.partial();

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please provide a valid email address').max(120),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(120),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
  website: z.string().optional().default(''), // Honeypot
});

export const loginSchema = z.object({
  username: z.string().trim().min(3, 'Username is required').max(40),
  password: z.string().min(6, 'Password is required').max(128),
});
