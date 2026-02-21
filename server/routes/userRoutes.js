import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Create or update user
router.post('/sync', async (req, res) => {
    const { firebaseId, email, displayName, photoURL } = req.body;

    try {
        let user = await User.findOne({ firebaseId });

        if (user) {
            // Update existing user
            user.displayName = displayName || user.displayName;
            user.photoURL = photoURL || user.photoURL;
            await user.save();
            return res.status(200).json({ message: 'User updated', user });
        }

        // Create new user
        user = new User({ firebaseId, email, displayName, photoURL });
        await user.save();
        res.status(201).json({ message: 'User created', user });
    } catch (error) {
        res.status(500).json({ message: 'Error syncing user', error: error.message });
    }
});

// Get user profile
router.get('/:firebaseId', async (req, res) => {
    try {
        const user = await User.findOne({ firebaseId: req.params.firebaseId });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user', error: error.message });
    }
});

// Save quiz result
router.post('/result', async (req, res) => {
    const { userId, topic, score, total } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { firebaseId: userId },
            {
                $push: {
                    quizHistory: { topic, score, total, date: new Date() }
                }
            },
            { new: true, upsert: true }
        );
        res.json({ message: 'Result saved successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Error saving result', error: error.message });
    }
});

// Toggle roadmap step completion
router.post('/toggle-step', async (req, res) => {
    const { userId, topic, stepTitle } = req.body;
    try {
        const user = await User.findOne({ firebaseId: userId });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const stepIndex = user.completedRoadmapSteps.findIndex(
            s => s.topic === topic && s.stepTitle === stepTitle
        );

        if (stepIndex > -1) {
            // Remove if exists (toggle off)
            user.completedRoadmapSteps.splice(stepIndex, 1);
        } else {
            // Add if doesn't exist (toggle on)
            user.completedRoadmapSteps.push({ topic, stepTitle });
        }

        await user.save();
        res.json({ message: 'Step toggled', completedRoadmapSteps: user.completedRoadmapSteps });
    } catch (error) {
        res.status(500).json({ message: 'Error toggling step', error: error.message });
    }
});

export default router;
