import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: string;
                email: string;
            };
        }
    }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied.",
        });
    }

    try {
        const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
        const decodeToken = jwt.verify(token, JWT_SECRET) as { userId: string; userEmail: string };

        const user = await prisma.user.findUnique({ where: { id: decodeToken.userId }, select: { id: true, email: true } });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid token - user not found",
            });
        }

        req.user = {
            userId: user.id,
            email: user.email,
        };
        return next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Access denied.",
        });
    }
}
