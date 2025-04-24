import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "USER"}});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "ADMIN"}});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSuperAdmin = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({where: {role: "SUPERADMIN"}});
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};


