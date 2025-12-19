import { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { prisma } from "./prisma";
import { Image } from "../generated/prisma/client";

export function handleFiles(userField: string) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = (req.query.id as string) || "guest";

            const files: Express.Multer.File[] = req.file ? [req.file] : Array.isArray(req.files) ? req.files : [];

            if (!files || files.length === 0) {
                return next();
            }

            const savedImages: Image[] = [];

            for (const file of files) {
                // Hash buffer
                const hashedBuffer = crypto.createHash("sha256").update(file.buffer).digest("hex");

                // Check if exists
                const exists = await prisma.image.findUnique({
                    where: { userId, hashedBuffer },
                });

                if (exists) {
                    return res.status(400).json({
                        success: false,
                        duplicated: true,
                        message: "File already exists for this user",
                    });
                }

                // Folder by type
                const typeFolder = file.mimetype.startsWith("image/")
                    ? "images"
                    : file.mimetype.startsWith("application/pdf")
                    ? "documents"
                    : "others";

                const finalPath = path.join(process.cwd(), "uploads", `user-${userId}`, typeFolder);

                fs.mkdirSync(finalPath, { recursive: true });

                // unique final name
                const ext = path.extname(file.originalname);
                const name = path.parse(file.originalname).name;
                const fileName = `${name}-${Date.now()}${ext}`;
                const fullPath = path.join(finalPath, fileName);

                // save file
                fs.writeFileSync(fullPath, file.buffer);

                // save to DB
                const newImage = await prisma.image.create({
                    data: {
                        fileName,
                        hashedBuffer,
                        mimeType: file.mimetype,
                        path: fullPath,
                        userId,
                    },
                });

                savedImages.push(newImage);
            }

            req.filesData = savedImages;
            next();
        } catch (error) {
            console.error("❌ Error handling files:", error);
            res.status(500).json({ success: false, message: "File processing failed" });
        }
    };
}
