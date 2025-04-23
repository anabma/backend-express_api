import { NextFunction, Request, Response } from "express";
import { PrismaClient, Format } from "@prisma/client";
import { SerializeUser } from '../types/models'
const prisma = new PrismaClient();

export const getAuth = (req: Request, res: Response) => {
    console.log(req.session)
    res.status(200).json({data: req.user, id: req.session.id})

}

export const logout = (req: Request, res: Response, next: NextFunction) => {
    req.logout(function(err) {
        if (err) { return next(err), res.status(500).json({message: 'No one to logout'}) }
        res.status(200).json({message: 'Logged out'})
      })
}

export const oauthCallback = (req: Request, res: Response, next: NextFunction) => {
    console.log(req.session)
    const user: SerializeUser = req.user ? req.user : {};
    res.redirect(`http://localhost:5173/profile/${JSON.stringify(user.firstName)}`)
    res.status(200)
}