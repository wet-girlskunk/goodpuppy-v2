import type {Request} from "express";
import {z} from "zod";
const uuid=z.string().uuid()

export function param(req: Request, name:string): string {
    const value = req.params[name];
    if (typeof value !=="string") throw new Error(`missing route param ${name}`);
    return value
}

export function queryUuid(req: Request, name:string): string|undefined{
    const value = req.query[name];
    if (typeof value !=="string") return undefined;
    return uuid.safeParse(value).success ? value : undefined;
}