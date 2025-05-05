import { Request, Response } from "express";

import { updateData } from "../utils/updateHelper";
import { prisma } from "../lib/prisma";

export const updateOrgProfile = async (req: Request, res: Response) => {
  const { logo, colors, introText } = req.body;
  const { orgId } = req.params;

  try {
    const profId = await prisma.orgProfile.findUnique({
      where: { organizationId: orgId },
      select: {
        id: true,
      },
    });
    if (!profId)
      throw new Error(`Couldn't find organization with id: ${orgId}`);
    
    const response = await updateData(
      profId.id,
      { logo, colors, introText },
      "orgProfile"
    );

    res.status(200).json({ data: response });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

export const getOrgProfile = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const orgProfile = await prisma.orgProfile.findUnique({ where: { organizationId: orgId } })
    res.status(200).json({ data: orgProfile });
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Internal server error" });
  }
}