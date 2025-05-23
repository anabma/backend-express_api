import { Request, Response, NextFunction } from "express";
import { SerializeUser } from "../types/models";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const username = process.env.LEARNIFIER_PUBLIC_KEY
const password = process.env.LEARNIFIER_SECRET_KEY
let auth = btoa(`${username}:${password}`);
const endpointURL = process.env.LEARNIFIER;


export function authCheck(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.status(401).json({ message: "Protected route blocked" });
  }
}

export async function learnifierAccount (req: Request, res: Response, next: NextFunction){
    const user = req.user as SerializeUser | undefined;
    
    if (!user) {
        return next();
      }

        try {
            const request = await fetch(`${endpointURL}/users`, {
                method: 'POST',
                headers: {
                    "Content-type" : "application/json",
                    'Authorization' : `Basic ${auth}`,
                },
                body: JSON.stringify({
                    externalId: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    primaryEmail: user.email
                })
            })
            const response = await request.json();
            if(!response) res.status(500)
            try {
                
                const request = await prisma.user.update({
                    where: {id: user.id},
                    data: {learnifierId: response.userId},
                });
            } catch (error) {
                res.status(500).json({ error: "Internal server error" });
            }
            next()
        } catch (error) {
            console.error('Error:', error);
            res.status(500).json({ error: "Internal server error" });
          }
}


export const checkOrgOwner = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as SerializeUser;
    const orgId = req.params.orgId;
  
    if (!user) {
       res.status(401).json({ error: "Unauthorized" });
       return
    }
  
    try {
      const organization = await prisma.organization.findUnique({
        where: { id: orgId },
        select: { ownerId: true },
      });
  
      if (!organization) {
         res.status(404).json({ error: "Organization not found" });
         return
      }
  
      if (user.role === "SUPERADMIN" || organization.ownerId === user.id) {
        next();
        return
      }
  
      next();
    } catch (error) {
      console.error(error);
       res.status(500).json({ error: "Internal server error" });
    }
  };

  export const checkSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as SerializeUser | undefined;
  
    if (!user || user.role !== "SUPERADMIN") {
      res.status(403).json({ error: "Forbidden" });
      return
    }
  
    return next();
  };