import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { Team } from "@prisma/client";

import { updateData } from "../utils/updateHelper";
import { addFullNameToUser } from "../utils/transformers";
import { InvitationCode, SerializeUser } from "../types/models";
import { getCourseData } from "../utils/projectUtils";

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
    } = req.body;

    try {
      const user = await prisma.user.create({
        data: { firstName, lastName, email },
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
      const { role, organizationId } = req.query;
      const filter: any = {};

      if (role) filter.role = role as string;
      if (organizationId) filter.organizationId = organizationId as string;

      const users = await prisma.user.findMany({
        where: filter,
      include: { 
        teams: { include: { courses: true } },
        assignedCourses: true,
      }
      });

      res.status(200).json({
        data: users.map((user) => {
        const teamCourses = user.teams.flatMap(team => team.courses || []);
        const allCourses = [...user.assignedCourses, ...teamCourses];
        const uniqueCourses = Array.from(
          new Map(allCourses.map(course => [course.id, course])).values()
        );
        
          return {...addFullNameToUser(user), courses: uniqueCourses}
        }),
        meta: {
          total: users.length,
          filters: { role, organizationId },
        },
      });
    } catch (error) {
      res.status(500).json({ error: "Faield to retrieve users" });
    }
  }

  // *
  // * GET BY ID
  // *
  async getById(req: Request, res: Response) {
    const { userId } = req.params;

    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
      include: { 
        teams: { include: { courses: true } },
        assignedCourses: true,
      }
      });

      if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
      }

    const teamCourses = user.teams.flatMap(team => team.courses || []);
    const allCourses = [...user.assignedCourses, ...teamCourses];
    const uniqueCourses = Array.from(
      new Map(allCourses.map(course => [course.id, course])).values()
    );

      res.status(200).json({ data: {
        ...addFullNameToUser(user),
        courses: uniqueCourses,
      } });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve user" });
    }
  }

    // *
  // * GET USER DATA
  // *
  async getUserData(req: Request, res: Response) {
    const user = req.user as SerializeUser;

    try {
      const userData = await prisma.user.findUnique({
        where: { id: user.id },
      include: { 
        teams: { include: { courses: true } },
        assignedCourses: true,
      }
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


  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { userId } = req.params;
    const { firstName, lastName, password, profileImage } = req.body;
  
    try {
      const updatedUser = await updateData(
        userId,
        { ...(firstName && { firstName }), 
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
