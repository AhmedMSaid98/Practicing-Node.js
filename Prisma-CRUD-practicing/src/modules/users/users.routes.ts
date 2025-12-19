import express from "express";
import { userController } from "./users.controller";

const router = express.Router();

router.post("/create-user", userController.createUser);
router.get("/get-user", userController.getUserById);
router.get("/get-all-users", userController.getAllUsers);
router.patch("/update-user", userController.updateUser);
router.delete("/delete-user", userController.deleteUser);

export const userRouter = router;
