import {createSigner, createVerifier} from "fast-jwt";
import type { Request, Response, NextFunction } from "express";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET not set!"); // unsafe to operate with unset secret


export const sign = createSigner({key: JWT_SECRET, expiresIn:"7d"});
const verify = createVerifier({key:JWT_SECRET});

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      tokenVersion?: number;
    }
  }
}

export function attachAuth(req: Request, _res: Response, next: NextFunction) {
    const auth = req.headers.authorization;
    const token = auth?.startsWith("Bearer ") ? auth.slice(7) : undefined;
     if (token) {
        try {
            const payload = verify(token) as {id: string; tokenVersion:number};
            req.userId = payload.id;
            req.tokenVersion = payload.tokenVersion;
        } catch { } //requireAuth rejects downstream if fails
    }
    next();
}

export function requireAuth(req: Request, res:Response, next:NextFunction) {
    if (!req.userId) return res.status(401).json({message:"Failed to authenticate",data:{}});
    next();
}