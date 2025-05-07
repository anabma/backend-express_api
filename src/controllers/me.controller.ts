import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getMe = async (req: Request, res: Response) => {
  const { userId } = req.params; 

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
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
        seat: true,
        orgCourse: true,
        teams: true,
        ownedOrganization: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.status(200).json({ data: user });
  } catch (error) {
    console.error(error);

    res.status(500).json({ error: "Failed to retrieve user" });
  }
};
