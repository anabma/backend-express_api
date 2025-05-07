import { Request, Response } from "express";
import { updateData } from "../utils/updateHelper";
import { prisma } from "../lib/prisma";

// Functions:
// GET BY ORGANIZATION
// UPDATE

export class OrgProfileController {
  // *
  // * GET BY ORGANIZATION
  // *
  async getByOrganizationId(req: Request, res: Response) {
    const { orgId } = req.params;

    try {
      const orgProfile = await prisma.orgProfile.findUnique({ 
        where: { organizationId: orgId } 
      });
      
      if (!orgProfile) {
        res.status(404).json({ error: "Organization profile not found" });
        return;
      }
      
      res.status(200).json({ data: orgProfile });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve organization profile" });
    }
  }

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { logo, colors, introText } = req.body;
    const { orgId } = req.params;

    try {
      const profile = await prisma.orgProfile.findUnique({
        where: { organizationId: orgId },
        select: { id: true },
      });
      
      if (!profile) {
        res.status(404).json({ error: "Organization profile not found" });
        return;
      }
      
      const updatedProfile = await updateData(
        profile.id,
        { logo, colors, introText },
        "orgProfile"
      );

      res.status(200).json({ data: updatedProfile });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update organization profile" });
    }
  }
}

export const orgProfileController = new OrgProfileController();
