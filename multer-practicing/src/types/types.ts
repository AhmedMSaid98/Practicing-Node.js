import { Request } from "express";
import { Image } from "../generated/prisma/client";

declare global {
    namespace Express {
        interface Request {
            filesData?: Image | Image[];
        }
    }
}
