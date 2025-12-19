import "dotenv/config";
import express from "express";
import { authRouter } from "./modules/auth/auth.routes";

const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());
app.use("/auth", authRouter);

app.listen(PORT, () => {
    console.log(`Server is now running on port: http://localhost:${PORT}`);
});
