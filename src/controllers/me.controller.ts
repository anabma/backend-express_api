import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { addFullNameToUser } from "../utils/transformers";
import { getCourseData } from "../utils/projectUtils";
import { SerializeUser } from "../types/models";

export const getMe = async (req: Request, res: Response) => {
 const user = req.user as SerializeUser;

    try {

      const userData = await prisma.user.findUnique({
        where: { id: user.id},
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
          teams: { include: { courses: true } },
          ownedOrganization: true,
          learnifierId: true
        },
      });

      if (!userData) {
        res.status(404).json({ error: "User not found" });
        return;
      }
      if(!userData?.learnifierId) {
        res.status(500).json({error: "Can't find learnifier ID"})
        return;
      }
        
    const courseLoginLinks = await getCourseData(userData.learnifierId)

    const teamCourses = userData.teams.flatMap(team => team.courses || []);
    const allCourses = [...userData.assignedCourses, ...teamCourses];
    const uniqueCourses = Array.from(
      new Map(allCourses.map(course => [course.id, course])).values()
    );

    const loginLinkMap = new Map(courseLoginLinks.map(({ projectName, ...rest }) => [projectName, rest]));

    const coursesWithLinks = uniqueCourses.map(course => {
      const match = loginLinkMap.get(course.name);
      return {
        ...course,
        ...(match || {})
      };
    });

      res.status(200).json({ data: {
        ...addFullNameToUser(userData),
        courses: coursesWithLinks,
      } });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve user" });
    }
  }
