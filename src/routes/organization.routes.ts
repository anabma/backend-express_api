import express from "express";
import {
  createOrganization,
  deleteOrganization,
  readManyOrganizations,
  readOneOrganization,
  updateOrganization,
} from "../controllers/organization.controller";

const router = express.Router();

router.post("/", createOrganization);
router.put("/:id", updateOrganization);
router.delete("/:id", deleteOrganization);
router.get("/:id", readOneOrganization);
router.get("/", readManyOrganizations);

export default router;
