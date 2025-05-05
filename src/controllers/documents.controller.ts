import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getDocuments = async (req: Request, res: Response) => {
  try {
    const documents = await prisma.document.findMany();
    res.status(200).json(documents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const uploadDocument = async (req: Request, res: Response) => {
  const { title, fileURL, description } = req.body;
  const { userId } = req.params;

  try {
    const newDocument = await prisma.document.create({
      data: {
        title,
        description,
        fileURL,
        uploaderId: userId,
      },
    });

    res.status(200).json(newDocument);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateDocument = async (req: Request, res: Response) => {
  const { title, fileURL, description } = req.body;
  const { docId } = req.params;

  try {
    const document = await prisma.document.update({
      where: { id: docId },
      data: {
        title,
        description,
        fileURL,
      },
    });
    res.status(200).json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteDocument = async (req: Request, res: Response) => {
  const { docId } = req.params;
  try {
    const documents = await prisma.document.delete({
      where: { id: docId },
    });
    res.status(200).json({ message: "Document deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
