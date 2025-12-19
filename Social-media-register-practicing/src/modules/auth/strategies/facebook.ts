import passport from "passport";
import { Strategy as FacebookStrategy } from "passport-facebook";
import "dotenv/config";

passport.use(
    new FacebookStrategy(
        {
            clientID: process.env.FB_APP_ID || "",
            clientSecret: process.env.FB_APP_SECRET || "",
            callbackURL: process.env.FB_CALLBACK || "http://localhost:5000/auth/facebook/callback",
            profileFields: ["id", "emails", "displayName", "photos"],
        },
        async (accessToken, refreshToken, profile, done) => {
            const email = profile.emails?.[0]?.value;
            const payload = {
                provider: "facebook",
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
