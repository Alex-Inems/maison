"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const supabase_js_1 = require("../lib/supabase.js");
async function requireAuth(req, res, next) {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) {
        res.status(401).json({ error: "Authentication required" });
        return;
    }
    const user = await (0, supabase_js_1.getUserFromRequest)(req);
    if (!user) {
        res.status(401).json({ error: "Invalid or expired token" });
        return;
    }
    req.user = { id: user.id, email: user.email };
    req.accessToken = token;
    next();
}
