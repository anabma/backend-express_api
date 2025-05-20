import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

import { updateData } from "../utils/updateHelper";
import { enrichUser, enrichUsers } from "../utils/userHelpers";
import { InvitationCode } from "../types/models";

// Functions:
// CREATE
// CREATE WITH INVITE CODE
// GET ALL
// GET BY ID
// UPDATE
// DELETE

export class UserController {
  // *
  // * CREATE
  // *
  async create(req: Request, res: Response) {
    const {
      firstName,
      lastName,
      email,
      // TODO: role
      // TODO: organization
      organizationId,
    } = req.body;

    try {
      const user = await prisma.user.create({
        data: { firstName, lastName, email, organizationId },
      });
      res.status(201).json({ data: user });
    } catch (error) {
      res.status(500).json({ error: "Failed to create user" });
    }
  }

  //*
  //* CREATE WITH INVITE CODE
  //*
  async createWithInviteCode(req: Request, res: Response) {
    const { inviteCode } = req.params;
    const { firstName, lastName } = req.body;
    try {
      const userData: InvitationCode | null =
        await prisma.invitationCode.findFirst({ where: { code: inviteCode } });

      if (!userData) {
        res.status(404).json({ error: "Invite code not found" });
        return;
      }
      const user = await prisma.user.create({
        data: {
          firstName,
          lastName,
          email: userData.email,
          organizationId: userData.organizationId,
        },
      });
      if (user) {
        await prisma.invitationCode.delete({ where: { code: inviteCode } });
      }

      res.status(200).json({ data: user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create user from invite code" });
    }
  }

  // *
  // * GET ALL
  // *
  async getAll(req: Request, res: Response) {
    try {
      const { role, organizationId, courseId } = req.query;
      const filter: any = {};
      const includeParam = (req.query.include as string) || "";
      const includes = includeParam.split(",").filter(Boolean);
      const includeSeatStats = includes.includes("seatstats");

      if (role) filter.role = role as string;
      if (organizationId) filter.organizationId = organizationId as string;

      let usersWithCourse: any[] = [];
      if (courseId) {
        const directlyAssigned = await prisma.user.findMany({
          where: {
            ...filter,
            assignedCourses: {
              some: { id: courseId as string },
            },
          },
          include: {
            organization: {
              include: {
                subscription: true,
                profile: true,
              },
            },
            teams: { include: { courses: true } },
            assignedCourses: true,
            seat: true,
          },
        });

        const assignedViaTeams = await prisma.user.findMany({
          where: {
            ...filter,
            teams: {
              some: {
                courses: { some: { id: courseId as string } },
              },
            },
          },
          include: {
            organization: {
              include: {
                subscription: true,
                profile: true,
              },
            },
            teams: { include: { courses: true } },
            assignedCourses: true,
            seat: true,
          },
        });

        // Merge the two sets of users, avoiding duplicates
        const combinedIds = new Set();
        for (const user of directlyAssigned) {
          combinedIds.add(user.id);
          usersWithCourse.push(user);
        }

        for (const user of assignedViaTeams) {
          if (!combinedIds.has(user.id)) {
            usersWithCourse.push(user);
          }
        }
      }

      const users = courseId
        ? usersWithCourse
        : await prisma.user.findMany({
            where: filter,
            include: {
              organization: {
                include: {
                  subscription: true,
                  profile: true,
                },
              },
              teams: { include: { courses: true } },
              assignedCourses: true,
              seat: true,
            },
          });

      const enrichedUsers = await enrichUsers(users, {
        includeCourses: true,
        includeSeatStats: includeSeatStats,
      });

      const finalUsers = courseId
      ? enrichedUsers.filter(user => 
          user.courses && 
          user.courses.some((course: any) => course.id === courseId)
        )
      : enrichedUsers;

      res.status(200).json({
        data: finalUsers,
        meta: {
          total: finalUsers.length,
          filters: { role, organizationId },
        },
      });
    } catch (error) {
      console.error("Error retrieving users:", error);
      res.status(500).json({ error: "Faield to retrieve users" });
    }
  }

  // *
  // * GET BY ID
  // *
  async getById(req: Request, res: Response) {
    const { userId } = req.params;
    const includeParam = (req.query.include as string) || "";
    const includes = includeParam.split(",").filter(Boolean);

    const includeOrganization = includes.includes("organization");
    const includeSubscription = includes.includes("subscription");
    const includeOrgProfile = includes.includes("orgprofile");
    const includeSeatStats = includes.includes("seatstats");

    try {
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
        where: { id: userId },
        include: includeObject,
      });

      if (includeOrganization) {
        includeObject.organization = {
          include: {
            ...(includeSubscription && { subscription: true }),
            ...(includeOrgProfile && { profile: true }),
          }
        };
      }

      // Use the consolidated enrichment function
      const enrichedUser = await enrichUser(user, {
        includeCourses: true,
        includeSeatStats: includeSeatStats,
      });

      res.status(200).json({ data: enrichedUser });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve user" });
    }
  }

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { userId } = req.params;
    const { firstName, lastName, password, profileImage } = req.body;

    try {
      const updatedUser = await updateData(
        userId,
        {
          ...(firstName && { firstName }),
          ...(lastName && { lastName }),
          ...(password && { password }),
          ...(profileImage && { profileImage }),
        },
        "user"
      );

      res.status(200).json({ data: updatedUser });
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  }

  //*
  //* DELETE
  //*
  async delete(req: Request, res: Response) {
    const { userId } = req.params;

    try {
      await prisma.user.delete({ where: { id: userId } });
      res.status(200).json({ message: "User deleted successfully." });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete user" });
    }
  }
}

export const userController = new UserController();
