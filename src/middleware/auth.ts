import { Request, Response, NextFunction } from "express";

export function authCheck (req: Request, res: Response, next: NextFunction) {

    if(req.isAuthenticated()) {
        next()
    } else {
        res.status(401).json({message: 'Protected route blocked'})
    }
}