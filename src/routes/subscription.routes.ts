import express from "express";
import { subscriptionController } from "../controllers/subscription.controller";

const router = express.Router();

// Core subscription routes
router.get("/", subscriptionController.getAll);
router.get("/organization/:orgId", subscriptionController.getByOrganizationId);
router.put("/organization/:orgId", subscriptionController.update);

// Seat management routes
router.put("/organization/:orgId/seats", subscriptionController.updateSeatLimit);

// Status management routes
router.post("/organization/:orgId/activate", subscriptionController.activate);
router.post("/organization/:orgId/deactivate", subscriptionController.deactivate);

export default router;
