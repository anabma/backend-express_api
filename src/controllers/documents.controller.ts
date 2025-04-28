import { Request, Response } from "express";
import { prisma } from "../index";

export const getDocuments = async (req: Request, res: Response) => {

    try {
        const documents = await prisma.document.findMany()
        res.status(200).json(documents)

    }catch(error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }    

}