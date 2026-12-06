import { Router } from "express";
import {asc, count, ilike, inArray, desc} from "drizzle-orm";
import { requireRole } from "../auth";
import { groupMemberships, users } from "@goodpuppy/shared/src/db/schema";
import { db } from "../db";
import { MySqlColumnBuilderWithAutoIncrement } from "drizzle-orm/mysql-core";

const router = Router();

const DEFAULT_PAGE_SIZE = 25;
const MAX_PAGE_SIZE= 100;
const MAX_PAGE = 1_000_000;

function intParam(value: unknown, fallback: number, min: number, max: number): number {
  const n = Number.parseInt(String(value ?? ''), 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

const escapeLike = (s: string) => s.replace(/[\\%_]/g, '\\$&');
type Sort = 'newest' | 'email';

router.get("/api/users", requireRole('mod'), async(req,res)=>{
    const page = intParam(req.query.page, 1, 1, MAX_PAGE);
    const pageSize = intParam(req.query.pageSize, DEFAULT_PAGE_SIZE, 1, MAX_PAGE_SIZE);
    const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 64) : '';

    const sort: Sort = req.query.sort === 'email' ? 'email' : 'newest';
    const where = search ? ilike(users.email, `${escapeLike(search)}%`) : undefined;
    const orderBy =
    sort === 'newest' ? [desc(users.created), desc(users.id)] : [asc(users.email), asc(users.id)];
    
    try {
        const [{total}] = await db.select({total: count()}).from(users).where(where);

        const rows = await db.select({id: users.id, email:users.email, createdAt: users.created, disabledAt: users.disabledAt}).from(users).where(where).orderBy(...orderBy).limit(pageSize).offset((page-1)*pageSize);

        
    }
})