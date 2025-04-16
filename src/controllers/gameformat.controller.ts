import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /gameformats
export const getGameFormats = async (req: Request, res: Response) => {
  try {
    const formats = await prisma.gameFormat.findMany();
    res.status(200).json({ data: formats });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

// GET /gameformats/:formatId
export const getGameFormat = async (req: Request, res: Response) => {
  const { formatId } = req.params;

  try {
    const format = await prisma.gameFormat.findUnique({ where: { id: formatId } });
    res.status(200).json({ data: format });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}
