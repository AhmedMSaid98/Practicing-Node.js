import express from "express";
import { Response, Request, NextFunction } from "express";
import { genericGetAllService } from "./utils/HelperFunctions/GenericGetAllService";
import { prisma } from "./libs/prisma";

const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/create", async (req: Request, res: Response, next: NextFunction) => {
    const data = { email: "adsfiona@gmail.com", fullName: "Ahmed Said" };
    const createUser = await prisma.user.create({ data });
    return res.status(200).json({ createUser });
});

app.get("/get-all-users", async (req: Request, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string);
    const limit = parseInt(req.query.limit as string);
    const email = req.query.email;
    const fullName = req.query.fullName;

    console.log(page, limit);

    if ((!page && limit) || (page && !limit)) {
        return res.status(400).json({
            success: false,
            message: "If page or limit is provided the other must be provided too",
        });
    }

    const list = await genericGetAllService(
        "user",
        { email: { contains: email }, fullName: { contains: fullName } },
        { id: true, email: true, fullName: true },
        "Users not found",
        "Users list found successfully",
        limit,
        page
    );
    return res.status(list.statusCode).json({
        list,
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is now running on port: ${PORT}`);
});
