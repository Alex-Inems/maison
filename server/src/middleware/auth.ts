import type { Request, Response, NextFunction } from "express";
import { getUserFromRequest } from "../lib/supabase.js";

export interface AuthedRequest extends Request {
    user?: { id: string; email?: string };
    accessToken?: string;
}

export async function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) {
        res.status(401).json({ error: "Authentication required" });
        return;
    }

    const user = await getUserFromRequest(req);
    if (!user) {
        res.status(401).json({ error: "Invalid or expired token" });
        return;
    }

    req.user = { id: user.id, email: user.email };
    req.accessToken = token;
    next();
}
