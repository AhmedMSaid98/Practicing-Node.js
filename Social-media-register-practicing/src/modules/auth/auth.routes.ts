import { Router } from "express";
import passport from "passport";
import { handleOAuthCallback } from "./auth.controller";

const router = Router();

// start oauth flow
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// callback
router.get("/google/callback", passport.authenticate("google", { session: false, failureRedirect: "/auth/failure" }), handleOAuthCallback);

// same pattern for facebook & github
router.get("/facebook", passport.authenticate("facebook", { scope: ["email"] }));
router.get("/facebook/callback", passport.authenticate("facebook", { session: false, failureRedirect: "/auth/failure" }), handleOAuthCallback);

router.get("/github", passport.authenticate("github", { scope: ["user:email"] }));
router.get("/github/callback", passport.authenticate("github", { session: false, failureRedirect: "/auth/failure" }), handleOAuthCallback);

router.get("/failure", (_, res) => res.status(401).json({ ok: false, message: "Auth failed" }));

export default router;
