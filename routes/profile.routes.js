import { Router } from "express";
import {
    loginCoder,
    loginManager,
    getProfile,
    updateProfile,
    verify,
    signupCoder,
    signupManager
} from "../controllers/profile.controllers.js"
import { signUpValidation } from "../validation/signUpValidation.js";
import { loginValidation } from "../validation/loginValidation.js";
import { authJwt, authorizationCoder, authorizationManager}  from "../middleware/authMiddleWare.js"
import { uploadMiddleware } from "../middleware/upload.middleware.js";

const router = Router()

router.post('/signup/coder', signUpValidation, signupCoder);
router.post('/signup/manager', signUpValidation,signupManager);
router.post('/login/coder', loginValidation, loginCoder);
router.post('/login/manager', loginValidation, loginManager);
router.get('/coder/:id',authJwt, authorizationCoder, getProfile);
router.get('/manager/:id', authJwt, authorizationManager ,getProfile);
router.get('/verify', verify);
router.put('/coder/:id', authJwt, authorizationCoder, uploadMiddleware.single('avatar'), updateProfile);
router.put('/manager/:id', authJwt, authorizationManager, updateProfile);



export default router