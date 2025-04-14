import { Request, Response } from "express";
import { PrismaClient, Format } from "@prisma/client";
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
  const { name, description, learnifierId, format } = req.body;

  try {
    const updateData: { name?: string, description?: string, learnifierId?: string, format?: Format } = {}

    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (learnifierId) updateData.learnifierId = learnifierId;
    if (format) updateData.format = format;

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: updateData
    });

    res.status(200).json({ data: updatedCourse });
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