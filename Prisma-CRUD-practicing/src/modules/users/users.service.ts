import { prisma } from "../../lib/prisma";
import {
    IUserCreate,
    IUserDelete,
    IUserGetAllUsers,
    IUserGetUserById,
    IUserUpdate,
} from "./users.validation";
import argon2 from "argon2";

async function createUser(data: IUserCreate) {
    try {
        console.log("Executing create user service..");
        const { firstName, lastName, email, password } = data;
        const firstName_lastNameExists = await prisma.user.findUnique({
            where: { firstName_lastName: { firstName, lastName } },
        });
        if (firstName_lastNameExists) {
            return { message: "[First name and last name already exists]", success: false };
        }
        const emailExists = await prisma.user.findUnique({ where: { email } });
        if (emailExists) {
            return { message: "Email already exists", success: false };
        }
        const hashedPassword = await argon2.hash(password);
        password === hashedPassword;
        const createUser = await prisma.user.create({
            data,
            select: { firstName: true, lastName: true, email: true },
        });
        if (!createUser) {
            return { message: "Something went wrong while creating user", success: false };
        }

        return { message: "User created successfully", data: createUser, success: true };
    } catch (error) {
        console.log("Error occured while executing create user: ", error);
    }
}

async function getUserById(data: IUserGetUserById) {
    try {
        const id = data;
        const user = await prisma.user.findUnique({ where: id });
        if (!user) {
            return { message: "User not found", success: false };
        }
        return { message: "User found successfully", success: true, data: user };
    } catch (error) {
        console.log("Something went wrong while executing get user by id", error);
    }
}

async function getAllUsers(data: IUserGetAllUsers) {
    try {
        const { email, firstName, lastName, limit, page } = data;
        let whereQuery: any = {};
        let selectQuery: any = { email: true, firstName: true, lastName: true };
        let skipQuery: number | undefined = undefined;
        let takeQuery: number | undefined = undefined;

        if (email) {
            whereQuery.email = email;
        }
        if (firstName) {
            whereQuery.firstName = firstName;
        }
        if (lastName) {
            whereQuery.lastName = lastName;
        }

        if (limit && page) {
            skipQuery = (page - 1) * limit;
            takeQuery = limit;
        } else if (page) {
            skipQuery = (page - 1) * 10;
            takeQuery = 10;
        } else if (limit) {
            skipQuery = 0;
            takeQuery = limit;
        }

        let userList: Object[];
        if (skipQuery !== undefined && takeQuery !== undefined) {
            userList = await prisma.user.findMany({
                where: whereQuery,
                select: selectQuery,
                skip: skipQuery,
                take: takeQuery,
            });
        } else {
            userList = await prisma.user.findMany({ where: whereQuery, select: selectQuery });
        }

        if (!userList || userList.length === 0) {
            return { success: false, message: "Users not found" };
        }
        return { success: true, message: "Users found successfully", data: userList! };
    } catch (error) {
        console.log("Error occured while executing create user: ", error);
    }
}

async function updateUser(data: IUserUpdate) {
    try {
        const { id, firstName, lastName, email, password } = data;
        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) {
            return { success: false, message: "User not found" };
        }

        if (firstName !== undefined && lastName !== undefined) {
            const firstName_lastNameExists = await prisma.user.findUnique({
                where: { firstName_lastName: { firstName, lastName } },
            });
            if (firstName_lastNameExists && firstName_lastNameExists.id !== id) {
                return { success: false, message: "First name and last name already exists" };
            }
        } else if (firstName !== undefined) {
            const firstName_lastNameExists = await prisma.user.findUnique({
                where: { firstName_lastName: { firstName, lastName: user.lastName } },
            });
            if (firstName_lastNameExists && firstName_lastNameExists.id !== id) {
                return { success: false, message: "First name and last name already exists" };
            }
        } else if (lastName !== undefined) {
            const firstName_lastNameExists = await prisma.user.findUnique({
                where: { firstName_lastName: { firstName: user.firstName, lastName } },
            });
            if (firstName_lastNameExists && firstName_lastNameExists.id !== id) {
                return { success: false, message: "First name and last name already exists" };
            }
        }

        if (email !== undefined) {
            const emailExists = await prisma.user.findUnique({ where: { email } });
            if (emailExists && emailExists.id !== id) {
                return { success: false, message: "Email already exists" };
            }
        }

        let hashedPassword;
        if (password !== undefined) {
            const verifyPassword = await argon2.verify(user.password, password);
            if (verifyPassword) {
                return { success: false, message: "New password cannot be the same as old password" };
            }
            hashedPassword = await argon2.hash(password);
        }

        const dataQuery = {
            ...(firstName !== undefined && { firstName }),
            ...(lastName !== undefined && { lastName }),
            ...(email !== undefined && { email }),
            ...(hashedPassword !== undefined && { password: hashedPassword }),
        };

        const selectQuery = {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
        };

        const updateUser = await prisma.user.update({ where: { id }, data: dataQuery, select: selectQuery });
        if (!updateUser) {
            return { success: false, message: "Something went wrong while updating user" };
        }
        return { success: true, message: "User updated successfully", data: updateUser };
    } catch (error) {
        console.log("Something went wrong while executing update user: ", error);
    }
}

async function deleteUser(data: IUserDelete) {
    try {
        const { id } = data;
        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) {
            return { success: false, message: "User not found" };
        }

        const deleteUser = await prisma.user.delete({ where: { id } });
        if (!deleteUser) {
            return { success: false, message: "Something went wrong while deleting user" };
        }
        return { success: true, message: "User deleted successfully" };
    } catch (error) {
        console.log("Something went wrong while executing delete user: ", error);
    }
}

export const userService = {
    createUser,
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser,
};
