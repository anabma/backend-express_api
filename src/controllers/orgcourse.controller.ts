import { Request, Response } from "express";
import { prisma } from "../index";
import { date } from "zod";

//Read Many
export const readManyOrgCourses = async (req: Request, res: Response) => {
  try {
    const { org } = req.query;
    const where = org ? { organizationId: org as string } : {};

    const orgCourses = await prisma.orgCourse.findMany({
      where,
      include: {
        course: true,
        organization: true,
        assignedUsers: true,
      },
    });
    res.status(200).json({ data: orgCourses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
//Read Many from Specific Org
export const readManyOrgCoursesFromOrg = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;

  try {
    const orgCourses = await prisma.orgCourse.findMany({
      where: { organizationId: id },
      include: {
        course: true,
        organization: true,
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
        organization: true,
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
  const { courseId, organizationId, introText } = req.body;

  try {
    const newOrgCourse = await prisma.orgCourse.create({
      data: {
        courseId,
        organizationId,
        introText,
      },
      include: {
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
//Update
//assign new user to specific OrgCourse
export const AddUserToOrgCourse = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { user } = req.body;

  try {
    const orgcourse = await prisma.orgCourse.findUnique({
      where: { id },
      include: {
        assignedUsers: {
          select: { id: true },
        },
      },
    });

    if (
      orgcourse?.assignedUsers.some((currentUser) => currentUser.id === user.id)
    ) {
      res
        .status(409)
        .json({ data: `${user.firstName} already has access to this course.` });
      return;
    } else {
      const oldUsers =
        orgcourse?.assignedUsers.map((user) => ({ id: user.id })) ?? [];
      const updatedUsers = [...oldUsers, { id: user.id }];

      const updateOrgCourse = await prisma.orgCourse.update({
        where: { id: orgcourse?.id },
        data: {
          assignedUsers: {
            set: updatedUsers,
          },
        },
        include: {
          assignedUsers: true,
        },
      });
      res
        .status(200)
        .json({
          data: `Added user : ${user.firstName} to orgCourse: ${orgcourse?.id}.`,
        });
    }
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
