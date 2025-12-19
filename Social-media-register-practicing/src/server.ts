import express from "express";
import session from "express-session";
import passport from "./libs/passport";
import authRouter from "./modules/auth";

import "dotenv/config";

const app = express();
app.use(express.json());

// minimal session config used by passport
app.use(session({ secret: process.env.SESSION_SECRET || "s", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

// mount auth module
app.use("/auth", authRouter);

app.get("/", (_, res) => res.send("API up"));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
