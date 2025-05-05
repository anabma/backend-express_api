import express from "express";
import {
  updateOrgProfile,
  getOrgProfile,
} from "../controllers/organization.profile.controller";

const router = express.Router();

router.put("/:orgId", updateOrgProfile);
router.get("/:orgId", getOrgProfile);

export default router;
