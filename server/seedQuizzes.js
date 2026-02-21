import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedAllQuizzes = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        const dataPath = path.join(__dirname, 'seeds', 'quizzes.json');
        const quizData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        for (const item of quizData) {
            const { topic, questions } = item;
            console.log(`Seeding quiz for: ${topic}...`);

            // Clear existing for this topic to avoid duplicates
            await Question.deleteMany({ topic });

            const created = await Question.insertMany(
                questions.map(q => ({ ...q, topic }))
            );
            console.log(`Successfully seeded ${created.length} questions for ${topic}.`);
        }

        console.log('--- ALL QUIZZES SEEDED SUCCESSFULLY ---');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding quizzes:', error);
        process.exit(1);
    }
};

seedAllQuizzes();
