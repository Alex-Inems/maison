"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_js_1 = require("../middleware/auth.js");
const supabase_js_1 = require("../lib/supabase.js");
const ALLOWED_TABLES = ["profiles", "bookings", "event_rsvps", "style_profiles", "saved_looks"];
const router = (0, express_1.Router)();
async function requireAdmin(req, res) {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data } = await supabase.from("profiles").select("role").eq("id", req.user.id).single();
    if (data?.role !== "admin") {
        res.status(403).json({ error: "Admin access required" });
        return false;
    }
    return true;
}
router.get("/tables/:table", auth_js_1.requireAuth, async (req, res) => {
    const table = String(req.params.table);
    if (!ALLOWED_TABLES.includes(table)) {
        res.status(400).json({ error: "Invalid table" });
        return;
    }
    if (!(await requireAdmin(req, res)))
        return;
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ rows: data ?? [] });
});
router.patch("/tables/:table/:id", auth_js_1.requireAuth, async (req, res) => {
    const table = String(req.params.table);
    if (!ALLOWED_TABLES.includes(table)) {
        res.status(400).json({ error: "Invalid table" });
        return;
    }
    if (!(await requireAdmin(req, res)))
        return;
    const updates = { ...req.body };
    delete updates.id;
    delete updates.created_at;
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase.from(table).update(updates).eq("id", req.params.id).select().single();
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ row: data });
});
router.delete("/tables/:table/:id", auth_js_1.requireAuth, async (req, res) => {
    const table = String(req.params.table);
    if (!ALLOWED_TABLES.includes(table)) {
        res.status(400).json({ error: "Invalid table" });
        return;
    }
    if (!(await requireAdmin(req, res)))
        return;
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { error } = await supabase.from(table).delete().eq("id", req.params.id);
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ ok: true });
});
router.get("/stats", auth_js_1.requireAuth, async (req, res) => {
    if (!(await requireAdmin(req, res)))
        return;
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const [profiles, bookings, rsvps, styleProfiles, looks] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("bookings").select("id", { count: "exact", head: true }),
        supabase.from("event_rsvps").select("id", { count: "exact", head: true }),
        supabase.from("style_profiles").select("id", { count: "exact", head: true }),
        supabase.from("saved_looks").select("id", { count: "exact", head: true }),
    ]);
    res.json({
        profiles: profiles.count ?? 0,
        bookings: bookings.count ?? 0,
        rsvps: rsvps.count ?? 0,
        styleProfiles: styleProfiles.count ?? 0,
        savedLooks: looks.count ?? 0,
    });
});
exports.default = router;
