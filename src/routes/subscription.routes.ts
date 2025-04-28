import express from "express";
import {
  readManySubscriptions,
  readOneSubscription,
  updateSubscription,
  activateSubscription,
  // changeSubscription,
  isSubscriptionActive,
  updateSubscriptionSeatLimit,
  deactivateSubscription,
} from "../controllers/subscription.controller";

const router = express.Router();

router.put("/:orgId", updateSubscription);
router.get("/:orgId", readOneSubscription);
router.get("/", readManySubscriptions);

router.put("/:orgId/activate", activateSubscription);
router.put("/:orgId/seat-limit", updateSubscriptionSeatLimit);
// router.put("/:orgId/change", changeSubscription);

router.patch("/subscription/:orgId/deactivate", deactivateSubscription);

export default router;
