import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { SerializeUser } from "../types/models";
const prisma = new PrismaClient();

export const getAuth = (req: Request, res: Response) => {
  const user: SerializeUser = req.user ? req.user : {};
  res.status(200).json({ data: user });
};

export const logout = (req: Request, res: Response, next: NextFunction) => {
    req.logout(function(err) {
        if (err) 
            { 
                return next(err), res.status(500).json({message: 'No one to logout'}) 
            } 
            else 
            {
                res.status(200).json({message: 'Logged out'})
            }
        })
}
// After succesfull oath loggin user is redirected to frontend
export const oauthCallback = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) res.status(500).json({ message: "No session found" });
  const user: SerializeUser = req.user ? req.user : {};
  res.redirect(`http://localhost:5173/register/`);
  res.status(200);
};
