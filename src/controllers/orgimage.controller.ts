import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const uploadImage = async (req: Request, res: Response) => {
  const organizationId = String(req.params.orgId);
  console.log(organizationId);

  if (!organizationId) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  if (!req.file) {
    res.status(400).json({ error: "No image uploaded" });
    return;
  }

  try {
    const orgProfile = await prisma.orgProfile.findUnique({
      where: { organizationId },
    });

    if (!orgProfile) {
      res.status(404).json({ error: "Organization profile not found" });
      return;
    }

    const updatedProfile = await prisma.orgProfile.update({
      where: { organizationId },
      data: {
        logo: req.file?.path,
        introText: req.body.introText,
      },
    });

    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error: "Fel vid uppladdning" });
  }
};
