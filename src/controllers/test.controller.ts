import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();



export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "USER"},
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        Seat: true,
        OrgCourse: true,
        teams: true,
        ownedOrganization: true,
        organizationId: true
      },});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "ADMIN"},
      select: {
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        Seat: true,
        OrgCourse: true,
        teams: true,
        ownedOrganization: true,
        organizationId: true
      },});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSuperAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "SUPERADMIN"},
      select: {
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        Seat: true,
        OrgCourse: true,
        teams: true,
        ownedOrganization: true,
      },});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};


