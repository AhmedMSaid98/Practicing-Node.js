import express, { Request, Response } from "express";
import swaggerUI from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";

const app = express();
const PORT = 3000;

app.use(express.json());

// swagger
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Project-Name",
            version: "1.0.0",
            description: "--------------",
        },
        servers: [{ url: "http://localhost:3000" }],
    },
    apis: ["./src/utils/swagger/*.ts"],
};

const specs = swaggerJsDoc(options);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(specs));

const user = { name: "ahmed", email: "aoisdnfoia@gmail.com" };
const createUser: Object[] = [];

app.get("/get-user", async (req: Request, res: Response) => {
    const search = req.query.search as string;
    if (user.name.includes(search)) {
        return res.status(200).json({
            success: true,
            data: user,
        });
    }
    return res.status(404).json({
        success: false,
        message: "User not found",
    });
});

app.post("/create-user", async (req: Request, res: Response) => {
    const name = req.body.name as string;
    const email = req.body.email as string;

    const newUser = createUser.push({ name, email });
    return res.status(200).json({
        success: true,
        data: createUser,
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port: http://localhost:${PORT}`);
    console.log(`🈷️ Swagger: http://localhost:3000/api-docs`);
});
