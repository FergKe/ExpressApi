import { Router } from "express";
import profileRoutes from "./profile.routes.js"
import challengeRoutes from "./challenge.routes.js"
import leaderboardRoutes from "./leaderboard.routes.js"
import submissionsRoutes from "./submissions.routes.js"
import statisticsRoutes from "./statistics.routes.js"

const router = Router();

router.use('/profile', profileRoutes)
router.use('/challenge', challengeRoutes);
router.use('/leaderboard', leaderboardRoutes);
router.use('/submissions', submissionsRoutes);
router.use('/statistics', statisticsRoutes);

export default router;