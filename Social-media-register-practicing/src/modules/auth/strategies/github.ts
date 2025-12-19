import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import "dotenv/config";

interface GitHubProfile {
    id: string;
    username: string;
    displayName: string;
    emails?: { value: string }[];
    photos?: { value: string }[];
}

passport.use(
    new GitHubStrategy(
        {
            clientID: process.env.GH_CLIENT_ID || "",
            clientSecret: process.env.GH_CLIENT_SECRET || "",
            callbackURL: process.env.GH_CALLBACK || "http://localhost:5000/auth/github/callback",
            scope: ["user:email"],
        },
        async (accessToken: string, refreshToken: string, profile: GitHubProfile, done: (error: any, user?: any) => void) => {
            const email = profile.emails?.[0]?.value;
            const payload = {
                provider: "github",
                providerId: profile.id,
                email,
                name: profile.displayName || profile.username,
                picture: profile.photos?.[0]?.value,
                accessToken,
                refreshToken,
            };
            done(null, payload);
        }
    )
);
