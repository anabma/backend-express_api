import { Router } from "express";
import * as controller from "../controllers/auth.controller";
import passport from "passport";
import { authCheck, learnifierAccount } from "../middleware/auth";

const router = Router();

router.get(
  "/google",
  passport.authenticate("google", {
    // initiates passport process -> passport.ts
    // scope defines what variabels we want from the google account API
    scope: ["profile", "email"],
    prompt: "select_account",
  })
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/",
    failureMessage: true,
  }),
  authCheck,
  learnifierAccount,
  controller.oauthCallback
);
router.post("/logout", authCheck, controller.logout);
router.get("/current/log", authCheck, controller.getAuth);

export default router;
