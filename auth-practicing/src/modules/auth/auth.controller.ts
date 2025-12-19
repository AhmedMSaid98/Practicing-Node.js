import { ZodError } from "zod";
import { authService } from "./auth.service";
import { forgetPasswordSchema, IForgetPasswordUser, ILoginUser, IRegisterUser, loginSchema, registerSchema } from "./auth.validation";
import { Request, Response } from "express";

export async function registerUser(req: Request, res: Response) {
    try {
        const request = req.body as IRegisterUser;
        const { success, data, error } = registerSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }

        const createUser = await authService.registerUser(data);
        if (!createUser?.success) {
            return res.status(400).json({
                success: false,
                message: createUser?.message,
            });
        }
        return res.status(200).json({
            success: false,
            message: createUser.message,
            data: createUser.data,
            token: createUser.token,
        });
    } catch (error) {
        console.log("Something went wrong while executing register user: ", error);
    }
}

export async function loginUser(req: Request, res: Response) {
    try {
        const request = req.body as ILoginUser;
        const { success, data, error } = loginSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }

        const login = await authService.loginUser(data);
        if (!login?.success) {
            return res.status(400).json({
                success: false,
                message: login?.message,
            });
        }
        return res.status(200).json({
            success: true,
            message: login.message,
            data: login.data,
            token: login.token,
        });
    } catch (error) {
        console.log("Something went wrong while executing login user: ", error);
    }
}

export async function forgetPassword(req: Request, res: Response) {
    try {
        const request = req.body as IForgetPasswordUser;
        const { success, data, error } = forgetPasswordSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }

        const forgetPasswordService = await authService.forgetPassword(data);
        if (!forgetPasswordService?.success) {
            return res.status(400).json({
                success: false,
                message: forgetPasswordService?.message,
            });
        }
        return res.status(200).json({
            success: false,
            message: forgetPasswordService.message,
        });
    } catch (error) {
        console.log("Something went wrong while executing forget password: ", error);
    }
}

export async function getAllUsers(req: Request, res: Response) {
    try {
        const userList = await authService.getAllUsers();
        if (!userList?.success) {
            return res.status(400).json({
                success: false,
                message: userList?.message,
            });
        }
        console.log(req.user?.userId, req.user?.email);
        return res.status(200).json({
            success: true,
            message: userList.message,
            data: userList.data,
        });
    } catch (error) {
        console.log("Something went wrong while executing get all users: ", error);
    }
}

export const authController = {
    registerUser,
    loginUser,
    forgetPassword,
    getAllUsers,
};
