import express from "express";
import { getPageContent, getPages, updatePageSection, getConfig } from "../controllers/page.controller";

const router = express.Router();

router.get("/config", getConfig);
router.get("/", getPages);
router.post("/:page", getPageContent);
router.put("/:page/:sectionId", updatePageSection);

export default router;