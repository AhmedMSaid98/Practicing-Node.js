import express, { NextFunction, Request, Response } from "express";
import { uploadImage } from "./libs/multer-upload";
import { prisma } from "./libs/prisma";
import { handleFiles } from "./libs/GenericHandleFilesMiddleware";
import multer, { MulterError } from "multer";

const app = express();
const PORT = 3000;

app.use(express.json());

// 🔥 Single file
app.post("/upload", uploadImage.single("image"), handleFiles("image"), (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        files: req.filesData,
        message: "File uploaded successfully",
    });
});

// 🔥 Multiple files
app.post("/upload-multiple", uploadImage.array("images", 10), handleFiles("images"), (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        files: req.filesData,
        message: "Files uploaded successfully",
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port: ${PORT}`);
});

// console.log(`File destination: ${file?.destination}\n File fieldName: ${file?.fieldname}\n File FileName: ${file?.filename}\n File MimeType: ${file?.mimetype}`);
// console.log(`File originalName: ${file?.originalname}\n File path: ${file?.path}\n File stream: ${file?.stream}\n File buffer: ${req.fileHash}`);
