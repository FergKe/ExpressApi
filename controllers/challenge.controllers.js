import {
    createChallengeService,
    getallChallenges,
    getChallengeByIdService,
    getChallengesByCategoryService
} from "../services/challenges.services.js"

export const createChallenge = async (req, res) => {
    try {
        const challenge = await createChallengeService(req.body);

        if ( !challenge ) {
            return res.status(404).json({ message: "No challenage" });
        };

        res.status(201).json(challenge);

    } catch ( error ) {
        res.status(404).json({ message: error.message });
    };
};

export const getChallenges = async (req, res) => {
    try {

        const challenges = await getallChallenges(req.user);

        res.status(200).json(challenges);

    } catch ( error ) {
        res.status(404).json({ message: error.message });
    };
};

export const getChallengeById = async (req, res) => {
    try {

        const { id } = req.params;
        const challengeById = await getChallengeByIdService(id)

        if ( !challengeById ) {
            return res.status(404).json({ message: "No id" });
        };

        res.status(200).json(challengeById)

    } catch (error) {
        res.status(404).json({ message: error.message });
    };
};

export const getChallengesByCategory = async (req, res) => {
    try {
        const { category } = req.query;
        const challengeByCategory = await getChallengesByCategoryService(category);

        if ( !challengeByCategory ) {
            return res.status(404).json({ message: "No category" });
        };

        res.status(200).json(challengeByCategory);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}