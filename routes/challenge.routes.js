import { Router } from "express";
import {
    createChallenge,
    getChallenges,
    getChallengeById,
    getChallengesByCategory
} from "../controllers/challenge.controllers.js"
import { challengeValidation } from "../validation/challengeValidation.js";

const router = Router()

router.post('/', challengeValidation,createChallenge);
router.get('/', getChallenges);
router.get('/:id', getChallengeById);
router.get('/:category', getChallengesByCategory);

export default router