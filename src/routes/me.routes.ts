import express from "express";
import { getMe } from "../controllers/me.controller";
import { authCheck } from "../middleware/auth";

const router = express.Router();

router.get("/", authCheck, getMe);

export default router;
