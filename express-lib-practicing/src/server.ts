import app from "./lib/app";
import dotenv from "dotenv";
import { middleware } from "./middleware/middleware";
dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(middleware);

app.get("/", (req, res) => {
    res.send("home page");
});

app.listen(PORT, () => {
    console.log(`Server running at port: localhost:${PORT}`);
});
