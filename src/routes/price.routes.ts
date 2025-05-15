import express from "express";
import { getPricesFile, getPlans, getPlanPrice, updatePlanPrice, addPlan, removePlan } from "../controllers/price.controller";

const router = express.Router();

router.get("/options", getPlans);
router.get("/", getPricesFile);
router.get("/:plan/:slots?", getPlanPrice);
router.post("/add-plan", addPlan);
router.put("/update-plan/:plan", updatePlanPrice);
router.delete("/remove-plan/:plan", removePlan);
export default router;