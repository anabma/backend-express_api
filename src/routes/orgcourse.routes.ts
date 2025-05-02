import express from "express";
import {
  readManyOrgCourses,
  readOneOrgCourse,
  createOrgCourse,
  updateOrgCourse,
  deleteOrgCourse,
} from "../controllers/orgcourse.controller";

const router = express.Router();

router.get("/", readManyOrgCourses);
router.get("/:id", readOneOrgCourse);
router.post("/", createOrgCourse);
router.put("/:id", updateOrgCourse);
router.delete("/:id", deleteOrgCourse);

export default router;
