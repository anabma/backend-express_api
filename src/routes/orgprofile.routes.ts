import express from "express";
import {
  updateOrgProfile,
  getOrgProfile,
} from "../controllers/orgprofile.controller";
import { uploadImage } from "../controllers/orgimage.controller";
import { upload } from "../middleware/upload";

const router = express.Router();

router.put("/:orgId", updateOrgProfile);
router.get("/:orgId", getOrgProfile);
// Image upload
router.post("/:id/upload", upload.single("image"), uploadImage);

export default router;
