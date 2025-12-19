import { Router } from "express";
import { authController } from "./auth.controller";
import { authMiddleware } from "../../middleware/auth-middleware";

const router = Router();

router.post("/register-user", authController.registerUser);
router.get("/login", authController.loginUser);
router.patch("/forget-password", authController.forgetPassword);
router.get("/get-all-users", authMiddleware, authController.getAllUsers);

export const authRouter = router;
