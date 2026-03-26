import Challenge from "../models/challenge.model.js"

export const createChallengeService = async (challenge) => {
    try {
        return await Challenge.create(challenge);
    } catch ( error ) {
        error.status = 503
        error.message = "Error creating challenge"
        throw error;
    }
};

export const getallChallenges = (user) => {
    try {
        if ( user.role === "manager" ) {
            return Challenge.find({ managerId: user.id });
        } else {
            return Challenge.find();
        }

    } catch ( error ) {
        error.status = 503
        error.message = "Error finding challenges"
        throw error;
    }
};

export const getChallengeByIdService = (id) => {
    try {
        return Challenge.findById(id);
    } catch ( error ) {
        error.status = 503
        error.message = "Error finding challenge"
        throw error;
    };
};

export const getChallengesByCategoryService = (category) => {
    try {
        return Challenge.find({ category: category });
    } catch ( error ) {
        error.status = 503
        error.message = "Error finding challenge"
        throw error;
    };
};