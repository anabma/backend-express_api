import { Router } from "express";
import { documentController } from "../controllers/documents.controller";

const router = Router();

// Document routes
router.post("/", documentController.create);
router.get("/", documentController.getAll);
router.put("/:docId", documentController.update);
router.delete("/:docId", documentController.delete);

export default router;
