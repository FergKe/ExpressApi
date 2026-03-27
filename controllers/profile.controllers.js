import { signUpValidation } from "../validation/signUpValidation.js";
import {
    createCoder,
    createManager,
    loginCoderService,
    loginManagerService,
    getUserProfile,
    updateUserProfile,
    verifyEmail,
} from "../services/profile.service.js"

export const signupCoder = async (req, res) => {
    try {
        const user = req.body;

        if ( !user ) {
            return res.status(404).json({ message: "No User" });
        };

        const response = await createCoder(user);
        res.status(201).json(response);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const signupManager = async (req, res) => {
    try {
        const user = req.body;

        if ( !user ) {
            return res.status(404).json({ message: "No User" });
        };
    
        const userManager = await createManager(user);
        res.status(200).json(userManager);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const loginManager = async (req, res) => {
    try {
        const user = req.body;

        if ( !user ) {
            return res.status(404).json({ message: "No User" });
        };

        const userManager = await loginManagerService(user);
        res.status(200).json(userManager);

    } catch (error) {
        res.status(404).json({ message: error.message });
    };
};
export const loginCoder = async (req, res) => {
    try {
        const user = req.body;

        if ( !user ) {
            return res.status(404).json({ message: "No User" });
        };

        const userCoder = await loginCoderService(user);
        res.status(200).json(userCoder);

    } catch (error) {
        res.status(404).json({ message: error.message });
    };
};

export const getProfile = async (req, res) => {
    try {
        const { id } = req.params;

        if ( !id ) {
            res.status(404).json({ message : "No profile"});
        };

        const profile = await getUserProfile(id, req.user);
        
        if ( !profile ) {
            res.status(404).json({ message : "No profile"});
        };

        res.status(200).json(profile);

    } catch (error) {
        return res.status(404).json({ message: error.message });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const body = req.body;

        if ( !body || !id ) {
            return res.status(404).json({ message : "No id or body" });
        }

        const updatedProfile = await updateUserProfile(id, body, req.file, req.user);

        if ( !updatedProfile ) {
            res.status(404).json({ message : "No updated profile" });
        };

        res.status(200).json(updatedProfile);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const verify = async (req, res) => {
    try {
        const { token } = req.query;

        if ( !token ) {
            res.status(401).json({ message: "No id to verify" });
        };

        const user = verifyEmail(token);
        res.status(200).json(user)
    } catch ( error ) {
        res.status(401).json({ message: error.messafe})
    };
};

