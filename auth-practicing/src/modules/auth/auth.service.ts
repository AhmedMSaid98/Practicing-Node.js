import { prisma } from "../../lib/prisma";
import { IForgetPasswordUser, ILoginUser, IRegisterUser } from "./auth.validation";
import { hashPassword, verifyPassword } from "../../utils/passwordHashing";
import { generateToken } from "../../utils/generateToken";

export async function registerUser(data: IRegisterUser) {
    try {
        const { email, firstName, lastName, password } = data;
        const firstName_lastNameExists = await prisma.user.findUnique({ where: { firstName_lastName: { firstName, lastName } } });
        if (firstName_lastNameExists) {
            return { success: false, message: "[First name and last name already exists]" };
        }

        const emailExists = await prisma.user.findUnique({ where: { email } });
        if (emailExists) {
            return { success: false, message: "Email already exists" };
        }

        const hashedPassword = hashPassword(password);
        password === hashedPassword;
        const createUser = await prisma.user.create({ data, select: { id: true, firstName: true, lastName: true, email: true } });
        if (!createUser) {
            return { success: false, message: "Something went wrong while creating user" };
        }

        const user = await prisma.user.findUnique({ where: { id: createUser.id } });
        if (!user) {
            return { success: false, message: "User not found" };
        }

        const token = await generateToken(user);
        const updateToken = await prisma.user.update({ where: { id: user.id }, data: { token } });
        if (!updateToken) {
            return { success: false, message: "Something went wrong while updating token" };
        }

        return { success: true, message: "User registered successfully", data: createUser, token: token };
    } catch (error) {
        console.log("Something went wrong while registering user", error);
    }
}

export async function loginUser(data: ILoginUser) {
    try {
        const { email, password } = data;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return { success: false, message: "Email or password is wrong" };
        }
        const matchPassword = verifyPassword(password, user.password);
        if (!matchPassword) {
            return { success: false, message: "Email or password is wrong" };
        }
        return { success: true, message: "User logged in", data: user, token: user.token };
    } catch (error) {
        console.log("Something went wrong while executing login user: ", error);
    }
}

export async function forgetPassword(data: IForgetPasswordUser) {
    try {
        const { email, firstName, password } = data;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return { success: false, message: "User not found" };
        }
        if (firstName !== user.firstName) {
            return { success: false, message: "First name is not valid" };
        }

        const hashedPassword = await hashPassword(password);
        if (hashedPassword === user.password) {
            return { success: false, message: "Password shouldn`t be as the old" };
        }
        const updateUser = await prisma.user.update({ where: { id: user.id }, data: { password: hashedPassword } });
        if (!updateUser) {
            return { success: false, message: "Something went wrong while updating user" };
        }
        return { success: false, message: "Password updated successfully" };
    } catch (error) {
        console.log("Something went wrong while executing forget password: ", error);
    }
}

export async function getAllUsers() {
    try {
        const userList = await prisma.user.findMany({ select: { id: true, email: true } });
        if (!userList) {
            return { success: false, message: "Users not found" };
        }
        return { success: true, message: "Users found successfully", data: userList };
    } catch (error) {
        console.log("Something went wrong while executing get all users: ", error);
    }
}

export const authService = {
    registerUser,
    loginUser,
    forgetPassword,
    getAllUsers,
};
