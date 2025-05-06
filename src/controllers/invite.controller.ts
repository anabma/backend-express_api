import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { generateCode } from "../utils/generateInvCode";

// Functions:
// CREATE
// GET BY ORGANIZATION

export class InvitationController {
  // *
  // * CREATE
  // *
  async create(req: Request, res: Response) {
    const { orgId } = req.params;
    const { email } = req.body;
  
    if (!email) {
      res.status(400).json({ message: "Email is required." });
      return;
    }
    if (!orgId?.trim()) {
      res.status(400).json({ message: "Invalid or missing organization ID." });
      return;
    }
  
    let inviteCode = "";
  
    try {
      // Generate a unique invite code
      while (inviteCode === "") {
        const tempCode = generateCode(10);
        const findResponse = await prisma.invitationCode.findUnique({
          where: { code: tempCode },
        });
        if (!findResponse) inviteCode = tempCode;
      }
      const newInvite = await prisma.invitationCode.create({
        data: {
          email,
          code: inviteCode,
          organizationId: orgId,
        },
      });
  
      res.status(200).json({ data: newInvite });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to create invite" });
    }
  };

  // *
  // * GET BY ORGANIZATION
  // *
  async getByOrganization(req: Request, res: Response) {
    const { orgId } = req.params;
    try {
      const invites = await prisma.invitationCode.findMany({
        where: { organizationId: orgId },
      });
  
      res.status(200).json({
        data: invites,
        meta: { total: invites.length }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to retrieve invites" });
    }
  };
}

export const invitationController = new InvitationController();
