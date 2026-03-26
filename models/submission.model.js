import mongoose from "mongoose";

const submissionModel = new mongoose.Schema(
    {
        coderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Coder'
        },
        challengeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Challenge'
        },
        lang: {
            type: String,
            required: true,
            enum: ['py', 'js']
        },
        code: {
            type: String,
            required: true,
        },
        passed: {
            type: Boolean,
            required: true,
        },
        score: {
            type: Number,
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model('Submission', submissionModel);