import jwt from "jsonwebtoken";
import "dotenv/config";
import { User } from "../generated/prisma/client";

export const generateToken = async (user: User) => {
    const accessToken = jwt.sign(
        {
            userId: user.id,
            userEmail: user.email,
        },
        process.env.JWT_SECRET || "",
        { expiresIn: "120m" }
    );

    return accessToken;
};

module.exports = { generateToken };
