import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDatabase from '../src/config/connectDatabase.js';
import Animation from '../src/models/Animation.js';
import Project from '../src/models/Project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workspaceRoot = path.resolve(__dirname, '..', '..');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const loadSeedFile = async (fileName) => {
  const filePath = path.join(workspaceRoot, 'database', 'seeds', fileName);
  const rawContent = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(rawContent);
};

const seedDatabase = async () => {
  await connectDatabase();

  const [projects, animations] = await Promise.all([
    loadSeedFile('projects.json'),
    loadSeedFile('animations.json')
  ]);

  await Promise.all([Project.deleteMany({}), Animation.deleteMany({})]);
  await Promise.all([Project.insertMany(projects), Animation.insertMany(animations)]);

  console.log('Seeded projects and animations successfully.');
};

seedDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Database seed failed.', error);
    process.exit(1);
  });
