import mongoose from "mongoose";
import bcrypt from "bcrypt";
const managerModel = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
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
            match: /^manager$/
        },
        verified:  {
            type: Boolean,
            required: true
        }
    }
);

managerModel.pre('save', async function () {
    if (!this.isModified('password')) return;
    
    this.password = await bcrypt.hash(this.password, 8);
});

export default mongoose.model('Manager', managerModel);