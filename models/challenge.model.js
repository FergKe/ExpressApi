import mongoose from "mongoose";

const codeTextSchema = new mongoose.Schema({
    language: {
        type: String,
        required: true,
        enum: ['py', 'js']
    },
    text: {
        type: String,
        required: true
    }
}, {_id: false});

const codeInputsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true
    }
}, {_id: false})

const codeSchema = new mongoose.Schema({
    functionName: {
        type: String,
        required: true
    },
    codeText: [codeTextSchema],
    inputs: [codeInputsSchema],

});

const testsInputSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    value: {
        type: Number,
        required: true
    }
})

const testsSchema = new mongoose.Schema({
    weight: {
        type: Number,
        required: true,
    },
    inputs: [testsInputSchema],
    output: {
        type: Number,
        required: true,
    }
})

const challengeModel = new mongoose.Schema({
    managerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Manager'
    },
    score: {
        type: Number,
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['graphs', 'data structures', 'math', 'algorithms', 'databases']
    },
    description: {
        type: String,
        required: true,
    },
    level: {
        type: String,
        required: true,
        enum: ['easy', 'medium', 'hard']
    },
    code: codeSchema,
    test: [testsSchema]

});

export default mongoose.model('Challenge', challengeModel);