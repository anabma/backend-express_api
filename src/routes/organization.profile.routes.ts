import express from "express";
import { orgProfileController } from "../controllers/organization.profile.controller";

const router = express.Router();

router.get("/:orgId", orgProfileController.getByOrganizationId);
router.put("/:orgId", orgProfileController.update);

export default router;
