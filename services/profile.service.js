import Coder from '../models/coder.model.js'
import Manager from '../models/manager.model.js'
import bcrypt from "bcrypt"
import { sendVerificationEmail } from '../utils/emailer.js';
import { signToken, verifyToken } from '../utils/jwt.js';
import { uploadAvatarToSupabase } from '../utils/supabase.js';

export const createCoder = async (user) => {
    const existingEmail = await Coder.findOne({ email: user.email })

    if ( existingEmail ) {
        const error = new Error("Email already exists!");
        error.status(409)
        throw error
    }
    user.verified = false;
    user.role = "coder";

    const newUser = await Coder.create(user);

    const token = signToken({ sub: newUser.id, email: newUser.role})

    sendVerificationEmail(newUser.email, token);

    const resUser = newUser.toObject();
    delete resUser.password;
    
    return {resUser}
};

export const createManager = async (user) => {
    const existingEmail = await Manager.findOne({ email: user.email })

    if ( existingEmail ) {
        const error = new Error("Email already exists!");
        error.status(409)
        throw error
    }
    user.verified = false;
    user.role = "manager";

    const newUser = await Manager.create(user);

    const token = signToken({ sub: newUser.id, role: newUser.role})

    sendVerificationEmail(newUser.email, token);

    const resUser = newUser.toObject();
    delete resUser.password;

    return {resUser}
};

export const loginCoderService = async (user) => {
    const existingUser = await Coder.findOne({ email: user.email }).select('+password');

    if ( !existingUser ) {
        const error = new Error("No user found!")
        error.status = 401
        throw error
    }

    if ( !existingUser.verified ) {
        const error = new Error("User is not verified!")
        error.status = 401
        throw error
    }
    console.log(existingUser.password, user.password)

    const passwordMatch = await bcrypt.compare(user.password, existingUser.password);

    if ( !passwordMatch ) {
        const error = new Error("Password does not match!")
        error.status = 401
        throw error
    }

    if ( existingUser.username !== user.username ) {
        const error = new Error("Username does not match!")
        error.status = 401
        throw error
    }

    const token = signToken ({ sub: existingUser.id, email: existingUser.email, role: existingUser.role })

    const resUser = existingUser.toObject()
    delete resUser.password

    return {resUser, token};
};

export const loginManagerService = async (user) => {
    const existingUser = await Manager.findOne({ email: user.email }).select('+password');

    if ( !existingUser ) {
        const error = new Error("No user found!")
        error.status = 401
        throw error
    }

    if ( !existingUser.verified ) {
        const error = new Error("User is not verified!")
        error.status = 401
        throw error
    }

    const passwordMatch = await bycrypt.compare(user.password, existingUser.password);

    if ( !passwordMatch ) {
        const error = new Error("Password does not match!")
        error.status = 401
        throw error
    }

    if ( !existingUser.username !== user.username ) {
        const error = new Error("Username does not match!")
        error.status = 401
        throw error
    }

    const token = signToken ({ sub: existingUser.id, email: existingUser.email, role: existingUser.role })

    const resUser = newUser.toObject()
    delete resUser.password

    return {resUser, token};
};

export const getUserProfile = async (id, user) => {
    try {
        if ( user.role === "manager" ) {
            const existingManager = await Manager.findById(id);
            return existingManager
        } else {
            const coders = await Coder.find()
            coders.sort((a, b) => b.score - a.score)
            const rank = coders.findIndex((coder) => coder.id === id) + 1
            const existingCoder = coders.find((coder) => coder.id === id)
            existingCoder.rank = rank
            return existingCoder
        }
    } catch ( error ) {
        error.status = 500
        error.message = "Internal Server Error"
        throw error
    }
};

export const updateUserProfile = async (id, body, file, user) => {
    try {
        let publicUrl = null;
        if (file) {
            publicUrl = await uploadAvatarToSupabase(file);
        }

        const allowedUpdates = {};
        if (body.firstName) allowedUpdates.firstName = body.firstName;
        if (body.lastName) allowedUpdates.lastName = body.lastName;
        if (body.about) allowedUpdates.about = body.about;
        if (publicUrl) allowedUpdates.avatar = publicUrl;

        // Ensure we only update the fields requested in the requirements
        if ( user.role === "manager" ) {
            const updatedManager = await Manager.updateOne({ _id: id }, { $set: allowedUpdates });
            return updatedManager;
        } else {
            const updatedCoder = await Coder.updateOne({ _id: id }, { $set: allowedUpdates });
            return updatedCoder;
        };
    } catch ( error ) {
        error.message = "Enternal Server Error"
        error.status = 500
        throw error
    }
};

export const verifyEmail = async (token) => {
    try {
        const decoded = await verifyToken(token, process.env.JWT_SECRET);
        console.log(decoded.sub)
        console.log(decoded.role)
        if ( decoded.role === 'coder' ) {
            const user = await Coder.findById(decoded.sub);
            console.log(user)
            if ( !user ) {
                throw new Error("no user")
            };
            await Coder.updateOne(user.id, {verified: true});
            return user
        } else {
            const user = await Coder.findById(decoded.sub);
            if ( !user ) {
                throw new Error("no user")
            };
            await Coder.updateOne(user.id, {verified: true});
            return user
        }
    } catch (error) {
        throw error("invalid token")
    };
};;