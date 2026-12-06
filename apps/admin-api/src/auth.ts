import type { Request, Response, NextFunction } from 'express';

export type Role = 'admin' | 'mod';

export const roleOf = (groups: string[]): Role | null => groups.includes('gp-admins') ? 'admin' : groups.includes('gp-mods') ? 'mod' : null;

export const requireRole = (min: Role) => (req: Request, res: Response, next: NextFunction) => {
    const user = req.session.user;
    const role = user && roleOf(user.groups);
    if (!user || !role) return res.status(401).json({ error: 'not logged in' });
    if (min === 'admin' && role !== 'admin') return res.status(403).json({ error: 'admins only' });
    next();
};