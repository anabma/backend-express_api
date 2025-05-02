import express from "express";
import { getMe } from "../controllers/me.controller";

const router = express.Router();

router.get("/:userId", getMe);

export default router;
