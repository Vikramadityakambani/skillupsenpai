import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Roadmap from './models/Roadmap.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedAllRoadmaps = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for roadmap seeding...');

        const dataPath = path.join(__dirname, 'seeds', 'roadmaps.json');
        const roadmapData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        for (const item of roadmapData) {
            const { topic, title, steps, finalGoal } = item;
            console.log(`Seeding roadmap for: ${topic}...`);

            await Roadmap.deleteMany({ topic });

            const newRoadmap = new Roadmap({ topic, title, steps, finalGoal });
            await newRoadmap.save();
            console.log(`Successfully seeded roadmap for ${topic}.`);
        }

        console.log('--- ALL ROADMAPS SEEDED SUCCESSFULLY ---');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding roadmaps:', error);
        process.exit(1);
    }
};

seedAllRoadmaps();
