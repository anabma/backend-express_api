import { Router } from "express";
import { documentController } from "../controllers/documents.controller";
import { documentUpload } from "../services/fileUpload/documentUpload";

const router = Router();

// Document routes
router.post("/", documentUpload, documentController.create);
router.get("/", documentController.getAll);
router.put("/:docId", documentUpload, documentController.update);
router.delete("/:docId", documentController.delete);

export default router;
