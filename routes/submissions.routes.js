import { Router } from "express";
import { postSubmission } from "../controllers/submission.controllers.js";
import { submissionValidation } from "../validation/submissionValidation.js";
import { authJwt, authorizationCoder } from "../middleware/authMiddleWare.js";

const router = Router();

router.post('/',authJwt, authorizationCoder, submissionValidation, postSubmission);

export default router;