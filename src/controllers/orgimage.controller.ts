import { Request, Response } from "express";
import { prisma } from "../index";

export const uploadImage = async (req: Request, res: Response) => {
  const orgId = String(req.params.id);
  const logo = req.file?.path;

  if (!logo) {
    res.status(400).json({ error: "No image uploaded" });
  }

  try {
    const updatedProfile = await prisma.orgProfile.update({
      where: { id: orgId },
      data: { logo: logo },
    });
    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error: "Could not upload image" });
  }
};
