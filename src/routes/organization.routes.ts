import express from "express";
import { organizationController } from "../controllers/organization.controller";
import { invitationController } from "../controllers/invite.controller";
import { seatController } from "../controllers/seat.controller";
import { organizationUserController } from "../controllers/organization.user.controller";

const router = express.Router();

// Organization routes
router.post("/", organizationController.create);
router.get("/", organizationController.getAll);
router.get("/:id", organizationController.getById);
router.put("/:id", organizationController.update);
router.delete("/:id", organizationController.delete);

// User routes
router.get("/:orgId/users", organizationUserController.getAll);

// Invitation routes
router.post("/:orgId/invites", invitationController.create);
router.get("/:orgId/invites", invitationController.getByOrganization);
router.delete("/:orgId/invites/:inviteId", invitationController.delete);

// Seat routes
router.get("/:orgId/seats", seatController.getByOrganization);
router.get("/:orgId/seats/:seatId", seatController.getById);
router.put("/:orgId/seats/:seatId", seatController.update);

export default router;
