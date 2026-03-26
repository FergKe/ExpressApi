import { Router } from "express";
import { getLeaderboard, getTopLeaderboard } from "../controllers/leaderboard.controllers.js";
import { leaderboardValidation } from "../validation/leaderboardValidation.js";
import { authJwt, authorizationCoder } from "../middleware/authMiddleWare.js"
const router = Router();

router.get('/', authJwt, authorizationCoder, getLeaderboard);
router.get("/top", authJwt, authorizationCoder, leaderboardValidation, getTopLeaderboard)

export default router;