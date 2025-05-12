import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { addFullNameToUser } from "../utils/transformers";
import { getUniqueLearnifierIdsByGenderYear, getUserCourses } from "../utils/getUserCourses";

export const getMe = async (req: Request, res: Response) => {
  const { userId } = req.params; 
  //TODO: Change to req.user instead of params

  try {

    const user = await prisma.user.findUnique({
      where: { id: userId },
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
        orgCourse: true,
        teams: true,
        ownedOrganization: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.status(200).json({ data: addFullNameToUser(user) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to retrieve user" });
  }
};
