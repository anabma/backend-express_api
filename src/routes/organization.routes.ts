import express from "express";
import {
  createInvitecode,
  createOrganization,
  deleteOrganization,
  readInviteCodes,
  readManyOrganizations,
  readOneOrganization,
  updateOrganization,
  readManySeatsByOrg,
  readOneSeatByOrg,
  getOrganizationUsers,
  updateSeat,
} from "../controllers/organization.controller";

const router = express.Router();

router.post("/", createOrganization);
router.put("/:id", updateOrganization);
router.delete("/:id", deleteOrganization);
router.get("/:id", readOneOrganization);
router.get("/", readManyOrganizations);
router.post("/:orgId/invite", createInvitecode);
router.get("/:orgId/invite", readInviteCodes);
router.get("/:orgId/users", getOrganizationUsers);

router.get("/:orgId/seats", readManySeatsByOrg);
router.get("/:orgId/seats/:seatId", readOneSeatByOrg);

router.put("/:orgId/seats/:seatId", updateSeat);

export default router;
