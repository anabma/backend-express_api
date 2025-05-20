import express from "express";
import { pageController } from "../controllers/page.controller";

const router = express.Router();

router.post("/", pageController.createPage)
router.post("/:page", pageController.createPageSection);
router.get("/config", pageController.getConfig);
router.get("/", pageController.getPages);
router.get("/iterable", pageController.getIterablePages);
router.get("/:page", pageController.getPageContent);
router.put("/:page/:sectionId", pageController.updatePageSection);
router.delete("/:page", pageController.deletePage)
router.delete("/:page/:sectionId", pageController.deletePageSection);

export default router;