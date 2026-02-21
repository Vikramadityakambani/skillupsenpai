import mongoose from 'mongoose';

const roadmapSchema = new mongoose.Schema({
    topic: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    title: {
        type: String,
        required: true
    },
    steps: [{
        title: { type: String, required: true },
        description: String,
        resources: [{
            title: String,
            url: String
        }],
        order: Number
    }],
    finalGoal: String,
    createdAt: { type: Date, default: Date.now }
});

const Roadmap = mongoose.model('Roadmap', roadmapSchema);

export default Roadmap;
