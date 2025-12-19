import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import "dotenv/config";

/**
 * We will map the profile to our own payload structure and set it as req.user
 */
passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            callbackURL: process.env.GOOGLE_CALLBACK || "http://localhost:5000/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
            const email = profile.emails?.[0]?.value;
            const payload = {
                provider: "google",
                providerId: profile.id,
                email,
                name: profile.displayName,
                picture: profile.photos?.[0]?.value,
                accessToken,
                refreshToken,
            };
            done(null, payload);
        }
    )
);

// for completeness (not storing sessions here); but passport requires serialize/deserialize
passport.serializeUser((user: any, done) => done(null, user));
passport.deserializeUser((obj: any, done) => done(null, obj));
