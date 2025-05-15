import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { addFullNameToUser } from "../utils/transformers";

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "USER"},
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        profileImage: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        seat: true,
        assignedCourses: true,
        teams: true,
        ownedOrganization: true,
        organizationId: true
      },});
    res.status(200).json({ data: addFullNameToUser(user) });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "ADMIN"},
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        profileImage: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        seat: true,
        assignedCourses: true,
        teams: true,
        ownedOrganization: true,
        organizationId: true
      },});
    res.status(200).json({ data: addFullNameToUser(user) });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSuperAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "SUPERADMIN"},
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        profileImage: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        seat: true,
        assignedCourses: true,
        teams: true,
        ownedOrganization: true,
      },});
    res.status(200).json({ data: addFullNameToUser(user) });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
