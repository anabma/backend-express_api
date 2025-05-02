import express from "express";
import {
  readFeedback,
  readOneFeedback,
  createFeedback,
  resolveFeedback,
  deleteFeedback,
} from "../controllers/feedback.controller";

const router = express.Router();

router.get("/", readFeedback);
router.get("/:feedbackId", readOneFeedback);
router.post("/", createFeedback);
router.put("/:feedbackId", resolveFeedback);
router.delete("/:feedbackId", deleteFeedback);

export default router;
