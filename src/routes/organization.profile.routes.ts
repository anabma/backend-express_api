import express from "express";
import { orgProfileController } from "../controllers/organization.profile.controller";
import { upload } from "../middleware/upload";
import { orgImageController } from "../controllers/orgimage.controller";
import { checkOrgOwner } from "../middleware/auth";

const router = express.Router();

router.get("/:orgId", checkOrgOwner, orgProfileController.getByOrganizationId);
router.put("/:orgId", checkOrgOwner, orgProfileController.update);
router.post("/upload/:orgId", checkOrgOwner, upload.single("image"), orgImageController.upload);

router.get("/:orgId", orgProfileController.getByOrganizationId);
router.put("/:orgId", upload.logo.single("logo"), orgProfileController.update);
//router.post("/upload/:orgId", upload.logo.single("logo"), orgImageController.upload);

export default router;
