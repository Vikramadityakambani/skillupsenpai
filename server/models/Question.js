import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
    topic: {
        type: String,
        required: true,
        index: true
    },
    question: {
        type: String,
        required: true
    },
    options: [{
        type: String,
        required: true
    }],
    correctAnswer: {
        type: Number, // Index of the correct option
        required: true
    },
    explanation: String,
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    }
});

const Question = mongoose.model('Question', questionSchema);

export default Question;
