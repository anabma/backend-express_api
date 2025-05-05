import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { updateData } from "../utils/updateHelper";
import { InvitationCode } from "../types/models";
import { addFullNameToUser } from "../utils/transformers";
const prisma = new PrismaClient();

// GET /users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const { role, organizationId } = req.query;
    const filter: any = {};
    
    if (role) filter.role = role as string;
    if (organizationId) filter.organizationId = organizationId as string;

    const users = await prisma.user.findMany({
      where: filter,
      include: {
        teams: { select: { id: true } }
      }
    });

    res.status(200).json({
      data: users.map(user => addFullNameToUser(user)),
      meta: {
        total: users.length,
        filters: { role, organizationId }
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET /users/:userId
export const getUser = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { teams: { select: { id: true }}}
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    };

    res.status(200).json({ data: addFullNameToUser(user) });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// POST /users
export const createUser = async (req: Request, res: Response) => {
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
    res.status(500).json({ error: "Internal server error" });
  }
};

// PUT /users/:userId
export const updateUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { firstName, lastName, password } = req.body;

  try {
    const response = await updateData(
      userId,
      { firstName, lastName, password },
      "user"
    );

    res.status(200).json({ data: response });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// DELETE /users/:userId
export const deleteUser = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    await prisma.user.delete({ where: { id: userId } });
    res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const createUserWithInviteCode = async (req: Request, res: Response) => {
  const { inviteCode } = req.params;
  const { firstName, lastName } = req.body;
  try {
    const userData: InvitationCode | null =
      await prisma.invitationCode.findFirst({ where: { code: inviteCode } });

    if (!userData) {
      res.status(404).json({ message: "Invite code not found" });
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

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
