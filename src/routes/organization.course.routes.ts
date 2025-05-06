import express from "express";
import {
  readManyOrgCourses,
  readOneOrgCourse,
  createOrgCourse,
  updateOrgCourse,
  deleteOrgCourse,
  readManyOrgCoursesFromOrg,
  AddUserToOrgCourse
} from "../controllers/organization.course.controller";

const router = express.Router();

router.get("/", readManyOrgCourses);
router.get("/:id", readOneOrgCourse);
router.get("/courses/:id", readManyOrgCoursesFromOrg);
router.post("/", createOrgCourse);
router.put("/:id", updateOrgCourse);
router.put("/course/:id", AddUserToOrgCourse);
router.delete("/:id", deleteOrgCourse);

export default router;
