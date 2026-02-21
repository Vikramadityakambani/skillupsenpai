import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    firebaseId: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        sparse: true // Allows multiple null/undefined values
    },
    displayName: String,
    name: String,
    role: {
        type: String,
        default: 'user'
    },
    photoURL: String,
    quizHistory: [{
        topic: String,
        score: Number,
        total: Number,
        date: { type: Date, default: Date.now }
    }],
    completedRoadmapSteps: [{
        topic: String,
        stepTitle: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model('User', userSchema);

export default User;
