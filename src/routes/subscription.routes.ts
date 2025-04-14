import express from "express"; 
import { readManySubscriptions, readOneSubscription, updateSubscription } from "../controllers/subscription.controller";

const router = express.Router()

router.put("/:orgId", updateSubscription)
router.get("/:orgId", readOneSubscription)
router.get("/", readManySubscriptions)



export default router;