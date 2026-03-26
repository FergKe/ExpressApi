import jwt from "jsonwebtoken";



export const signToken = (payload) => {
    if ( !process.env.JWT_SECRET ) {
        throw new Error("jwt secret not set yet");
    };
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
};

export const verifyToken = (token) => {
    if ( !process.env.JWT_SECRET ) {
        throw new Error("jwt secret not set yet");
    };
    return jwt.verify(token, process.env.JWT_SECRET);
};

