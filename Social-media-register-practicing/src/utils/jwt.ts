import jwt from "jsonwebtoken";
import { User } from "../generated/prisma/client";

export const signJwt = (user: User) => {
    return jwt.sign(
        {
            userId: user.id,
            userEmail: user.email,
        },
        process.env.JWT_SECRET!, // secret must exist
        { expiresIn: "120m" } // valid string
    );
};
