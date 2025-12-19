import express from "express";
import { userRouter } from "./modules/users/users.routes";

const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());

app.use("/user", userRouter);

app.listen(PORT, () => {
    console.log(`Server is now running on port: http://localhost:${PORT}`);
});
