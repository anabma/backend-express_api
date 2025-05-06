import express from "express";
import {
  updateOrgProfile,
  getOrgProfile,
} from "../controllers/orgprofile.controller";
import { uploadImage } from "../controllers/orgimage.controller";
import { upload } from "../middleware/upload";

const router = express.Router();
router.get("/:orgId", getOrgProfile);
router.post("/upload/:orgId", upload.single("image"), uploadImage);
router.put("/:orgId", updateOrgProfile);

export default router;
