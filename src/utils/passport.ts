import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth2";
import { Profile, SerializeUser } from "../types/models";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

passport.serializeUser((user: SerializeUser, done) => {
  console.log("Inside serialize", user);
  done(null, user);
});

passport.deserializeUser((user: SerializeUser, done) => {
  console.log("Inside deserialize:", user);
  done(null, user);
});

const ID = process.env.GOOGLE_CLIENT_ID || "";
const SECRET = process.env.GOOGLE_CLIENT_SECRET || "";

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn(
    "Google OAuth credentials are missing. Google authentication will be disabled."
  );
  console.warn(
    "Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env file to enable Google login."
  );
} else {
  passport.use(
    new GoogleStrategy(
      {
        clientID: ID,
        clientSecret: SECRET,
        callbackURL: "/auth/google/callback",
      },
      async (_accessToken, _refreshToken, profile: Profile, done) => {
        // callback after google login is completed
        console.log("starting");
        const firstName = profile.given_name;
        const lastName = profile.family_name;
        const email = profile.email;
        const password = profile.id;

        try {
          prisma.user
            .findUnique({ where: { email: email } })
            .then(async (user) => {
              if (user) {
                done(null, {
                  role: user.role,
                  email: user.email,
                  firstName: user.firstName,
                  lastName: user.lastName,
                });
              } else {
                const user = await prisma.user.create({
                  data: { firstName, lastName, email, password },
                });
                done(null, {
                  role: user.role,
                  email: user.email,
                  firstName: user.firstName,
                  lastName: user.lastName,
                });
                console.log("created user:", user);
              }
            });
        } catch (error) {
          console.error("error:", error);
        }
      }
    )
  );
}
