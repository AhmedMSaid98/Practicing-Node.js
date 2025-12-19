import { Request, Response } from "express";
import { createOrGetUserFromOAuth } from "./auth.service";
import { signJwt } from "../../utils/jwt";
import { FRONTEND_URL } from "../../utils/constants";

export async function handleOAuthCallback(req: Request, res: Response) {
    // passport attaches profile info to req.user
    // our strategy will set req.user to an object with provider, providerId, emails, displayName, photos, tokens (customize in strategy)
    const payload: any = req.user;

    try {
        const user = await createOrGetUserFromOAuth(payload);
        if (!user) {
            throw new Error("User not found");
        }
        const token = await signJwt(user);

        // Option A: redirect to frontend with token (query string)
        return res.redirect(`${FRONTEND_URL}/auth/success?token=${token}`);

        // Option B: return JSON (if callback is called from SPA via popup, might use CORS+fetch)
        // res.json({ token, user });
    } catch (err: any) {
        console.error(err);
        return res.status(500).json({ ok: false, message: "Server error" });
    }
}
