import { verifyToken } from "../utils/jwt.js";

export const authJwt = ( req, res, next ) => {
    try {
        const header = req.headers.authorization;

        if ( !header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Miss or invalid Authorization heaader" });
        }

        const token = header.slice("Bearer ".length).trim();
        const decoded = verifyToken(token);

        req.user = {
            sub: decoded.id,
            email: decoded.email,
            role: decoded.role
        };

        next();
    } catch ( error ) {
        return res.status(403).json({ message: "Forbidden access1!" });
    }
};

export const authorizationCoder = (req, res, next) => {
    if ( req.user.role !== "coder" ) {
        return res.status(403).json({ message: "Forbidden access2!" });
    }

    next();
}

export const authorizationManager = (req, res, next) => {
    if ( req.user !== "manager" ) {
        return res.status(403).json({ message: "Forbidden access3!" });
    }

    next();
}