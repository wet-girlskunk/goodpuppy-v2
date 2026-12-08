import {z} from "zod";
import type { Request, Response, NextFunction} from "express";
const uuid=z.string().uuid();

export function validateUuidParams(...names:string[]){
    return (req: Request, res: Response, next: NextFunction) =>{
        for (const name of names){
            if (!uuid.safeParse(req.params[name]).success) return res.status(404).json({error:"not_found"})
        }
    next();
    }
}