import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { addFullNameToUser } from "../utils/transformers";
import { getCourseData } from "../utils/projectUtils";
import { SerializeUser } from "../types/models";
import { enrichUser } from "../utils/userHelpers";

export const getMe = async (req: Request, res: Response) => {
  const { id } = req.user as SerializeUser;

  try {
    const includeParam = (req.query.include as string) || "";
    const includes = includeParam.split(",").filter(Boolean);

    const includeOrganization = includes.includes("organization");
    const includeSubscription = includes.includes("subscription");
    const includeOrgProfile = includes.includes("orgprofile");
    const includeSeatStats = includes.includes("seatstats");

    const includeObject: any = {
      teams: { include: { courses: true } },
      assignedCourses: true,
      seat: true,
    };

    if (includeOrganization) {
      includeObject.organization = {
        include: {
          ...(includeSubscription && { subscription: true }),
          ...(includeOrgProfile && { profile: true }),
        },
      };
    }

    const user = await prisma.user.findUnique({
      where: { id },
      include: includeObject,
    });

    if (includeOrganization) {
      includeObject.organization = {
        include: {
          ...(includeSubscription && { subscription: true }),
          ...(includeOrgProfile && { profile: true }),
        },
      };
    }

    // Use the consolidated enrichment function
    const enrichedUser = await enrichUser(user, {
      includeCourses: true,
      includeSeatStats: includeSeatStats,
    });

    const courseLoginLinks = await getCourseData(enrichedUser.learnifierId);

    const teamCourses = enrichedUser.teams.flatMap(
      (team: any) => team.courses || []
    );
    const allCourses = [...enrichedUser.assignedCourses, ...teamCourses];
    const uniqueCourses = Array.from(
      new Map(allCourses.map((course) => [course.learnifierId, course])).values()
    );

    const loginLinkMap = new Map(
      courseLoginLinks.map(({ learnifierId, ...rest }) => [String(learnifierId), rest])
    );

    const coursesWithLinks = uniqueCourses.map((course) => {
      const match = loginLinkMap.get(String(course.learnifierId));
      return {
        ...course,
        ...(match || {}),
      };
    });

    res.status(200).json({ data: { ...enrichedUser, courses:coursesWithLinks } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to retrieve user" });
  }
};
