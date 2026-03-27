import mongoose from "mongoose";
import bcrypt from "bcrypt";
const coderModel = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
        },
        firstName: {
            type: String
        },
        lastName: {
            type: String
        },
        about: {
            type: String
        },
        avatar: {
            type: String
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            required: true,
            match: /^coder$/
        },
        verified:  {
            type: Boolean,
            required: true
        },
        score: {
            type: Number,
            required: true,
            default: 0,
        },
        solved: {
            type: Array,
            required: true,
            default: []
        }
    }
);

coderModel.pre('save', async function () {
    if (!this.isModified('password')) return;
    
    this.password = await bcrypt.hash(this.password, 8);
});

export default mongoose.model('Coder', coderModel);