import express from "express"; 
import { createInvitecode, createOrganization, deleteOrganization, readManyOrganizations, readOneOrganization, updateOrganization } from "../controllers/organization.controller";

const router = express.Router();

router.post("/", createOrganization)
router.put("/:id", updateOrganization)
router.delete("/:id", deleteOrganization)
router.get("/:id", readOneOrganization)
router.get("/", readManyOrganizations)
router.post("/:orgId/invite", createInvitecode);
router.get("/:orgId/invite");


export default router;
