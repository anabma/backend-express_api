import { Request, Response } from "express";
import { prisma } from "../index";

export const uploadImage = async (req: Request, res: Response) => {
  const organizationId = String(req.params.orgId);
  console.log(organizationId);

  if (!organizationId) {
    res.status(400).json({ error: "Ogiltigt id" });
  }

  if (!req.file) {
    res.status(400).json({ error: "Ingen bild uppladdad" });
  }

  try {
    const orgProfile = await prisma.orgProfile.findUnique({
      where: { organizationId },
    });

    if (!orgProfile) {
      res.status(404).json({ error: "Organization profile not found" });
    }

    const updatedProfile = await prisma.orgProfile.update({
      where: { organizationId },
      data: { logo: req.file?.path },
    });

    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error: "Fel vid uppladdning" });
  }
};
