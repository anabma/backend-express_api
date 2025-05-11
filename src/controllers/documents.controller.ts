import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { updateData } from "../utils/updateHelper";

// Functions:
// CREATE (upload)
// GET ALL
// UPDATE
// DELETE

export class DocumentController {
  // *
  // * CREATE
  // *
  async create(req: Request, res: Response) {
    const { title, fileURL, description } = req.body;
    const { userId } = req.params;

    try {
      const document = await prisma.document.create({
        data: {
          title,
          description,
          fileURL,
          uploaderId: userId,
        },
      });

      res.status(200).json({ data: document });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to upload document" });
    }
  };

  // *
  // * GET ALL
  // *
  async getAll(req: Request, res: Response) {
    try {
      const documents = await prisma.document.findMany();
      res.status(200).json({
        data: documents,
        meta: { total: documents.length }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve documents" });
    }
  };

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { title, fileURL, description } = req.body;
    const { docId } = req.params;

    try {
      const document = await prisma.document.findUnique({
        where: { id: docId }
      });
      
      if (!document) {
        res.status(404).json({ error: "Document not found" });
        return;
      }

      const updatedDocument = await updateData(
        docId, 
        { title, fileURL, description }, 
        "document"
      );

      res.status(200).json({ data: updatedDocument });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update document" });
    }
  };

  // *
  // * DELETE
  // *
  async delete(req: Request, res: Response) {
    const { docId } = req.params;
    try {
      const document = await prisma.document.findUnique({
        where: { id: docId }
      });
      
      if (!document) {
        res.status(404).json({ error: "Document not found" });
        return;
      }

      const deletedDocument = await prisma.document.delete({ where: { id: docId } });
      
      res.status(200).json({
        data: deletedDocument,
        message: "Document deleted successfully."
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to delete document" });
    }
  };
}

export const documentController = new DocumentController();
