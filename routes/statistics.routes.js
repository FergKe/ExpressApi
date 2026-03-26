import { Router } from "express";
import { getStatistics, getStatisticsByCategory, getHeatMap } from "../controllers/statistics.controllers.js";
import { authJwt, authorizationCoder } from "../middleware/authMiddleWare.js";

const router = Router();

router.get('/', authJwt, authorizationCoder, getStatistics);
router.get('/:category', authJwt, authorizationCoder, getStatisticsByCategory);
router.get('/heatmap/:startDate/:endDate', authJwt, authorizationCoder, getHeatMap);

export default router;