import path from "path";
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

// Functions:
// UPLOAD

export class OrgImageController {
  //*
  //* UPLOAD
  //*
  async upload(req: Request, res: Response) {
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

    // Extract just the filename, but store the upload path for frontend
    const relativeFilePath = `uploads/${path.basename(req.file.path)}`;

    const updatedProfile = await prisma.orgProfile.update({
      where: { organizationId },
      data: {
        logo: relativeFilePath,
        introText: req.body.introText || orgProfile.introText,
      },
    });

    res.status(200).json({ data: updatedProfile });
  } catch (error) {
    res.status(500).json({ error: "Failed to upload organization logo" });
  }
};

}

export const orgImageController = new OrgImageController();
