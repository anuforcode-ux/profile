import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/db.js';
import { env, validateServerEnv } from '../config/env.js';
import { Achievement } from '../models/Achievement.js';
import { Admin } from '../models/Admin.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { SEED_ACHIEVEMENTS, SEED_PROJECTS, SEED_SKILLS } from '../utils/seedData.js';

async function runSeed() {
  try {
    validateServerEnv();
    await connectDB();

    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany(SEED_SKILLS);
      console.log(`Seeded ${SEED_SKILLS.length} skills.`);
    } else {
      console.log(`Skills collection already has ${skillCount} records; skipping.`);
    }

    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(SEED_PROJECTS);
      console.log(`Seeded ${SEED_PROJECTS.length} projects.`);
    } else {
      console.log(`Projects collection already has ${projectCount} records; skipping.`);
    }

    const achievementCount = await Achievement.countDocuments();
    if (achievementCount === 0) {
      await Achievement.insertMany(SEED_ACHIEVEMENTS);
      console.log(`Seeded ${SEED_ACHIEVEMENTS.length} achievements.`);
    } else {
      console.log(`Achievements collection already has ${achievementCount} records; skipping.`);
    }

    if (env.ADMIN_PASSWORD) {
      const username = env.ADMIN_USERNAME.toLowerCase();
      const existingAdmin = await Admin.findOne({ username });
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
        await Admin.create({
          username,
          hashedPassword,
          role: 'admin',
        });
        console.log(`Seeded initial admin account: ${username}`);
      } else {
        console.log(`Admin account '${username}' already exists; skipping.`);
      }
    } else {
      console.warn('ADMIN_PASSWORD is not set in server/.env; skipped admin seeding.');
    }

    await disconnectDB();
    console.log('Database seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

runSeed();
