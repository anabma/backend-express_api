import express from "express";
import {
  getDocuments,
  uploadDocument,
  updateDocument,
  deleteDocument,
} from "../controllers/documents.controller";

const router = express.Router();

router.get("/", getDocuments);
router.post("/:userId", uploadDocument);
router.put("/:docId", updateDocument);
router.delete("/:docId", deleteDocument);

export default router;
