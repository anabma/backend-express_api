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
