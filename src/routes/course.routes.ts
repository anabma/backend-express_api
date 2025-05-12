import { Router } from "express";
import { courseController } from "../controllers/course.controller";

const router = Router();

// Course routes
router.post("/", courseController.create);
router.get("/", courseController.getAll);
router.get("/:courseId", courseController.getById);
router.put("/:courseId", courseController.update);
router.delete("/:courseId", courseController.delete);

export default router;
