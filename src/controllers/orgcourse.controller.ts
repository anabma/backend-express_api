import { Request, Response } from "express";
import { prisma } from "../index";
import { date } from "zod";

//Read Many
export const readManyOrgCourses = async (req: Request, res: Response) => {
  try {
    const orgCourses = await prisma.orgCourse.findMany({
      include: {
        course: true,
        Organization: true,
        assignedUsers: true,
      },
    });
    res.status(200).json({ data: orgCourses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//Read One
export const readOneOrgCourse = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const orgCourse = await prisma.orgCourse.findUnique({
      where: { id },
      include: {
        course: true,
        Organization: true,
        assignedUsers: true,
      },
    });
    if (!orgCourse) {
      res.status(404).json({ message: "OrgCourse not found" });
      return;
    }
    res.status(200).json({ data: orgCourse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//Create
export const createOrgCourse = async (req: Request, res: Response) => {
  const { courseId, organizationId, introText, assignedUserIds } = req.body;

  console.log("Assigned user IDs:", assignedUserIds);

  try {
    const newOrgCourse = await prisma.orgCourse.create({
      data: {
        courseId,
        organizationId,
        introText,
        assignedUsers: {
          connect: assignedUserIds?.map((id: string) => ({ id })),
        },
      },
      include: {
        assignedUsers: true,
        course: true,
      },
    });
    res.status(201).json({ data: newOrgCourse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//Update
//Här ersätts bara alla assignedUsers, vilket även det kanske borde göras bättre sen
//En endpoint för att hantera assignedUsers-logiken (lägga till, ta bort användare), eller flera endpoints?
export const updateOrgCourse = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { introText, assignedUserIds } = req.body;

  try {
    const updateOrgCourse = await prisma.orgCourse.update({
      where: { id },
      data: {
        introText,
        assignedUsers: {
          set: assignedUserIds?.map((id: string) => ({ id })),
        },
      },
      include: {
        assignedUsers: true,
      },
    });
    res.status(200).json({ data: updateOrgCourse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//Delete
export const deleteOrgCourse = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.orgCourse.delete({ where: { id } });
    res.status(200).json({ message: "Course deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
