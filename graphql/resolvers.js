import jwt from "jsonwebtoken";
import Challenge from "../models/challenge.model.js";
import Submission from "../models/submission.model.js";
import { getallChallenges, getChallengeByIdService } from "../services/challenges.services.js";

export const resolvers = {
    getAllChallenges: async ({ category }, context) => {
        const req = context.req;
        // req.user might be set if we use middleware, or we extract token from headers
        let user = req.user;
        if (!user && req && req.headers && req.headers.authorization) {
            const token = req.headers.authorization.split(" ")[1];
            try {
                user = jwt.verify(token, process.env.JWT_SECRET);
            } catch (err) {
                console.error("JWT Verify Error:", err);
            }
        }
        
        let challenges = [];
        if (category) {
            challenges = await Challenge.find({ category });
        } else {
            if (user && user.role === "manager") {
                challenges = await Challenge.find({ managerId: user.id });
            } else {
                challenges = await Challenge.find();
            }
        }

        // Add status and solutionRate
        const formattedChallenges = await Promise.all(challenges.map(async (c) => {
            const challengeObj = c.toObject();
            const submissions = await Submission.find({ challengeId: c._id });
            const total = submissions.length;
            const passed = submissions.filter(s => s.passed).length;
            const solutionRate = total === 0 ? 0 : (passed / total) * 100;
            
            let status = "Unsolved";
            if (user && user.role === "coder") {
                const userSubs = submissions.filter(s => s.coderId.toString() === user.id.toString());
                if (userSubs.some(s => s.passed)) {
                    status = "Solved";
                } else if (userSubs.length > 0) {
                    status = "Attempted";
                }
            }

            return {
                ...challengeObj,
                _id: challengeObj._id.toString(),
                status,
                solutionRate
            };
        }));

        return formattedChallenges;
    },

    getChallengeById: async ({ id }) => {
        return await getChallengeByIdService(id);
    },

    getAllCategories: async () => {
        return ['graphs', 'data structures', 'math', 'algorithms', 'databases'];
    }
};
