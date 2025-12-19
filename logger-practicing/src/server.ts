import express from "express";
import logger from "./libs/logger";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.listen(PORT, () => {
    logger.info(`🚀 Server is running on port: ${PORT}`);
});
