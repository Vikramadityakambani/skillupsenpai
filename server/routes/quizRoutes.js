import express from 'express';
import Question from '../models/Question.js';

const router = express.Router();

// Get questions by topic
router.get('/:topic', async (req, res) => {
    try {
        const questions = await Question.find({ topic: req.params.topic });
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching questions', error: error.message });
    }
});

// Seed questions (for development)
router.post('/seed', async (req, res) => {
    const { topic, questions } = req.body;
    try {
        await Question.deleteMany({ topic });
        const createdQuestions = await Question.insertMany(
            questions.map(q => ({ ...q, topic }))
        );
        res.status(201).json({ message: 'Questions seeded successfully', count: createdQuestions.length });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding questions', error: error.message });
    }
});

export default router;
