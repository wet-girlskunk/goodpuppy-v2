import type { Request } from "express";
import { ipKeyGenerator } from "express-rate-limit";

export function getClientIp(req: Request): string {
  const cfIp = req.headers["cf-connecting-ip"];
  if (typeof cfIp === "string" && cfIp.length > 0) return ipKeyGenerator(cfIp);
  
  return ipKeyGenerator(req.ip ?? "unknown"); //staging fallback
}