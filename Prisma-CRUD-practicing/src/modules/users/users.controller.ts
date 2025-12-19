import { Request, Response } from "express";
import {
    createUserSchema,
    deleteUserSchema,
    getAllUsersSchema,
    getUserByIdSchema,
    IUserCreate,
    IUserDelete,
    IUserGetAllUsers,
    IUserGetUserById,
    IUserUpdate,
    updateUserSchema,
} from "./users.validation";
import { ZodError } from "zod";
import { userService } from "./users.service";

export async function createUser(req: Request, res: Response) {
    try {
        const request = req.body as IUserCreate;
        const { success, data, error } = await createUserSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }
        const createUser = await userService.createUser(data);
        if (!createUser?.success) {
            return res.status(400).json({
                success: false,
                message: createUser?.message,
            });
        }
        return res.status(200).json({
            message: createUser.message,
            data: createUser.data,
        });
    } catch (error) {
        console.log("Something went wrong while executing create user");
    }
}

export async function getUserById(req: Request, res: Response) {
    try {
        const request = req.query as IUserGetUserById;
        const { success, data, error } = await getUserByIdSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }
        const user = await userService.getUserById(data);
        if (!user?.success) {
            return res.status(404).json({
                success: false,
                message: user?.message,
            });
        }
        return res.status(200).json({
            success: true,
            message: user.message,
            data: user.data,
        });
    } catch (error) {
        console.log("Something went wrong while executing get user by id");
    }
}

export async function getAllUsers(req: Request, res: Response) {
    try {
        const request = req.body as IUserGetAllUsers;
        const { success, data, error } = await getAllUsersSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }
        const userList = await userService.getAllUsers(data);
        if (!userList?.success) {
            return res.status(404).json({
                success: false,
                message: userList?.message,
            });
        }
        return res.status(200).json({
            success: true,
            message: userList.message,
            data: userList.data,
        });
    } catch (error) {
        console.log("Something went wrong while executing get all user");
    }
}

export async function updateUser(req: Request, res: Response) {
    try {
        const request = req.body as IUserUpdate;
        const { success, data, error } = await updateUserSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }
        const updateUser = await userService.updateUser(data);
        if (!updateUser?.success) {
            return res.status(400).json({
                success: false,
                message: updateUser!.message,
            });
        }
        return res.status(200).json({
            success: true,
            message: updateUser.message,
            data: updateUser.data,
        });
    } catch (error) {
        console.log("Something went wrong while executing update user");
    }
}

export async function deleteUser(req: Request, res: Response) {
    try {
        const request = req.query as IUserDelete;
        const { success, data, error } = await deleteUserSchema.safeParse(request);
        if (!success) {
            return res.status(400).json({
                success: false,
                message: JSON.parse(error.message).map((error: ZodError) => error.message),
            });
        }
        const deleteUser = await userService.deleteUser(data);
        if (!deleteUser?.success) {
            return res.status(400).json({
                success: false,
                message: deleteUser?.message,
            });
        }
        return res.status(200).json({
            success: true,
            message: deleteUser.message,
        });
    } catch (error) {
        console.log("Something went wrong while executing delete user");
    }
}
export const userController = {
    createUser,
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser,
};
