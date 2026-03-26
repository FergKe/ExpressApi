import Coder from "../models/coder.model.js"

export const getLeaderboardService = async () => {
    try {
        const coders = await Coder.find()
        const responseCoders = coders.map((coder) => {
            return coder.pick(["id", "username", "score", "solved"])
        })
        responseCoders.sort((a, b) => b.score - a.score)
        return responseCoders
    } catch ( error ) {
        error.status = 503
        error.message = "Error getting leaderboard"
        throw error;
    }
};

export const getTopLeaderboardService = async (num) => {
    try {
        const coders = await Coder.find()
        coders.sort((a, b) => b.score - a.score)
        const topCoders = coders.slice(0, num)
        const responseCoders = topCoders.map((coder) => {
            return coder.pick(["id", "username", "score", "solved"])
        })
        return responseCoders
    } catch ( error ) {
        error.status = 503
        error.message = "Error getting leaderboard"
        throw error;
    }
}