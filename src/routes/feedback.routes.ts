import {Router } from "express";
import { feedbackController } from "../controllers/feedback.controller";

const router = Router();

// Feedback routes
router.post("/", feedbackController.create);
router.get("/", feedbackController.getAll);
router.get("/:feedbackId", feedbackController.getById);
router.put("/:feedbackId", feedbackController.resolve);
router.delete("/:feedbackId", feedbackController.delete);

export default router;
