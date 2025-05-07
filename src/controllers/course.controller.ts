import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { updateData } from "../utils/updateHelper";

// Functions:
// CREATE
// GET ALL
// GET BY ID
// UPDATE
// DELETE

export class CourseController {
  // *
  // * CREATE
  // *
  async create(req: Request, res: Response) {
    const {
      name,
      description,
      learnifierId
    } = req.body;

    try {
      const course = await prisma.course.create({
        data: { 
          name, 
          description, 
          learnifierId
        }
      });
      
      res.status(201).json({ data: course });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create course" });
    }
  }

  // *
  // * GET ALL
  // *
  async getAll(req: Request, res: Response) {
    try {
      const courses = await prisma.course.findMany();
      
      res.status(200).json({ 
        data: courses,
        meta: { total: courses.length }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve courses" });
    }
  }

  // *
  // * GET BY ID
  // *
  async getById(req: Request, res: Response) {
    const { courseId } = req.params;

    try {
      const course = await prisma.course.findUnique({ 
        where: { id: courseId } 
      });
      
      if (!course) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      
      res.status(200).json({ data: course });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve course" });
    }
  }

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { courseId } = req.params;
    const { name, description, learnifierId, gameFormatId } = req.body;

    try { 
      const course = await prisma.course.findUnique({
        where: { id: courseId }
      });
      
      if (!course) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      
      const updatedCourse = await updateData(
        courseId, 
        { name, description, learnifierId, gameFormatId }, 
        "course"
      );
      
      res.status(200).json({ data: updatedCourse });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update course" });
    }
  }

  // *
  // * DELETE
  // *
  async delete(req: Request, res: Response) {
    const { courseId } = req.params;

    try {
      const course = await prisma.course.findUnique({
        where: { id: courseId }
      });
      
      if (!course) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      
      await prisma.course.delete({ where: { id: courseId } });
      res.status(200).json({ message: "Course deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to delete course" });
    }
  }
}

export const courseController = new CourseController();
