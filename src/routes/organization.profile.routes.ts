import express from "express";
import { orgProfileController } from "../controllers/organization.profile.controller";
import { upload } from "../middleware/upload";
import { uploadImage } from "../controllers/orgimage.controller";

const router = express.Router();

router.get("/:orgId", orgProfileController.getByOrganizationId);
router.put("/:orgId", orgProfileController.update);
router.post("/upload/:orgId", upload.single("image"), uploadImage);

export default router;
