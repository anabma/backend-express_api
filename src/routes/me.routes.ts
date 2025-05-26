import express from "express";
import { getMe, updateMe } from "../controllers/me.controller";

const router = express.Router();

router.get("/", getMe);
router.put("/", updateMe);

export default router;
