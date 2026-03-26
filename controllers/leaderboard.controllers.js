import {
    getLeaderboardService,
    getTopLeaderboardService
} from "../services/leaderboard.services.js"

export const getLeaderboard = async (req, res) => {
    try {
        const leaderboard = await getLeaderboardService();

        if ( !leaderboard ) {
            res.status(404).json({ message: "No Leaderboard" });
        };

        res.status(200).json(leaderboard)

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getTopLeaderboard = async (req, res) => {
    try {
        const num = req.query.top;

        const topLeaderboard = await getTopLeaderboardService(num);

        if ( !topLeaderboard ) {
            res.status(404).json({ message: "No top leaderboard " });
        };

        res.status(200).json(topLeaderboard)

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}
