import express from 'express';
import Roadmap from '../models/Roadmap.js';

const router = express.Router();

// Get roadmap by topic
router.get('/:topic', async (req, res) => {
    try {
        const roadmap = await Roadmap.findOne({ topic: req.params.topic });
        if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });
        res.json(roadmap);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching roadmap', error: error.message });
    }
});

// Seed roadmaps (for development)
router.post('/seed', async (req, res) => {
    const { topic, title, steps, finalGoal } = req.body;
    try {
        await Roadmap.deleteMany({ topic });
        const newRoadmap = new Roadmap({ topic, title, steps, finalGoal });
        await newRoadmap.save();
        res.status(201).json({ message: 'Roadmap seeded successfully', roadmap: newRoadmap });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding roadmap', error: error.message });
    }
});

export default router;
