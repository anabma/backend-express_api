import {Router } from "express";
import { documentController } from "../controllers/documents.controller";

const router = Router();

// Document routes
router.post("/", documentController.create);
router.get("/", documentController.getAll);
router.put("/:courseId", documentController.update);
router.delete("/:courseId", documentController.delete);

export default router;
