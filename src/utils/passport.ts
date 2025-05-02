import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth2";
import { Profile, SerializeUser } from "../types/models";
import { PrismaClient } from "@prisma/client";
import { createUser } from "../controllers/learnifier.controller";
const username = process.env.LEANIFIER_PUBLIC_KEY
const password = process.env.LEARNIFIER_SECRET_KEY
let auth = btoa(`${username}:${password}`);
const endpointURL = process.env.LEARNIFIER;

const prisma = new PrismaClient();

const ID = process.env.GOOGLE_CLIENT_ID ? process.env.GOOGLE_CLIENT_ID : '';
const SECRET = process.env.GOOGLE_CLIENT_SECRET ? process.env.GOOGLE_CLIENT_SECRET : '';


passport.serializeUser((user: SerializeUser, done) => {
    console.log('Inside serialize',user)
    done(null, user)
})

passport.deserializeUser((user: SerializeUser , done) => {
    console.log('Inside deserialize:', user)
    done(null, user);
})


passport.use(
    new GoogleStrategy(
        {
            clientID: ID ,
            clientSecret: SECRET,
            callbackURL: "/auth/google/callback",
    }, async (_accessToken, _refreshToken, profile: Profile, done) => {
        // callback after google login is completed 
        console.log('starting')
        const firstName = profile.given_name;
        const lastName = profile.family_name;
        const email = profile.email;
        const password = profile.id;

        try {
            prisma.user.findUnique({ where: { email: email } }).then(async (user) => {
            if(user) {
                done(null, {email: user.email, role: user.role, id: user.id, firstName: user.firstName, lastName: user.lastName})
            } else {
                const user = await prisma.user.create({
                data: { firstName , lastName , email , password }
                });
                done(null, {email: user.email , role: user.role, id: user.id, firstName: user.firstName, lastName: user.lastName})
                createUser
            }
            });
        } catch (error) {
            console.error('error:', error)
        }
    }
)
);

