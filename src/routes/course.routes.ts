import { Router } from "express";
import * as controller from "../controllers/course.controller";
const router = Router();

router.get("/", controller.getCourses);
router.post("/", controller.createCourse);
router.get("/:courseId", controller.getCourse);
router.put("/:courseId", controller.updateCourse);
router.delete("/:courseId", controller.deleteCourse);

export default router;

export const getCoursesPath = {
  '/courses': {
    get: {
      summary: 'Get all courses',
      tags: ['Courses'],
      responses: {
        200: {
          description: 'A list of all courses',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  data: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/Course'
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    post: {
      summary: 'Create a course',
      tags: ['Courses'],
      responses: {
        200: {
          description: 'Course information',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                $ref: '#/components/schemas/Course'
              }
            }
          }
        }
      }
    }
  },
  '/courses/{courseId}': {
    get: {
      summary: "Get a course",
      tags: ["Courses"],
      responses: {
        200: {
          description: "Course information",
          content: {
            "application/json": {
              schema: {
                type: "object",
                $ref: '#/components/schemas/Course'
              }
            }
          }
        }
      }
    },
    put: {
      summary: "Update a course",
      tags: ["Courses"],
      responses: {
        200: {
          description: "Updated information of course",
          content: {
            "application/json": {
              schema: {
                type: "object",
                $ref: '#/components/schemas/Course'
              }
            }
          }
        }
      }
    },
    delete: {
      summary: "Delete a course",
      tags: ["Courses"],
      responses: {
        200: {
          description: "Course deleted successfully",
          content: {
            "application/json": {
              schema: {
                type: "object",
                $ref: '#/components/schemas/Course'
              }
            }
          }
        }
      }
    }
  }
};
