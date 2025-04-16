import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { updateData } from "../utils/updateHelper";

const prisma = new PrismaClient();

// GET /courses
export const getCourses = async (req: Request, res: Response) => {
  try {
    const courses = await prisma.course.findMany();
    res.status(200).json({ data: courses });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

// GET /courses/:courseId
export const getCourse = async (req: Request, res: Response) => {
  const { courseId } = req.params;

  try {
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    res.status(200).json({ data: course });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

// POST /courses
export const createCourse = async (req: Request, res: Response) => {
  const {
    name,
    description,
    learnifierId
  } = req.body;

  try {
    const course = await prisma.course.create({
      data: { name, description, learnifierId }
    });
    res.status(201).json({ data: course });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

// PUT /course/:courseId
export const updateCourse = async (req: Request, res: Response) => {
  const { courseId } = req.params;
  const { name, description, learnifierId, gameFormatId } = req.body;

  try { 
    const response = await updateData(courseId, {name, description, learnifierId, gameFormatId}, "course");
    res.status(200).json({ data: response });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

// DELETE /courses/:courseId
export const deleteCourse = async (req: Request, res: Response) => {
  const { courseId } = req.params;

  try {
    await prisma.course.delete({ where: { id: courseId } });
    res.status(200).json({ message: "Course deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}