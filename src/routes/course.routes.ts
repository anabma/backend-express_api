import { Router } from "express";
import { courseController } from "../controllers/course.controller";

const router = Router();

// Course routes
router.post("/", courseController.create);
router.get("/", courseController.getAll);
router.get("/:courseId", courseController.getById);
router.put("/:courseId", courseController.update);
router.delete("/:courseId", courseController.delete);

// Stats route
router.get("/stats/:organizationId", courseController.getCourseStats);

// User assignment routes
router.get("/:courseId/users", courseController.getAssignedUsers);
router.post("/:courseId/users", courseController.assignUser);
router.delete("/:courseId/users/:userId", courseController.removeUser);


export default router;
