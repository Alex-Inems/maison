"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const events_js_1 = require("../services/events.js");
const auth_js_1 = require("../middleware/auth.js");
const supabase_js_1 = require("../lib/supabase.js");
const router = (0, express_1.Router)();
router.get("/events", (_req, res) => {
    res.json({ events: events_js_1.MAISON_EVENTS });
});
router.get("/rsvps", auth_js_1.requireAuth, async (req, res) => {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("event_rsvps")
        .select("*")
        .eq("user_id", req.user.id)
        .eq("status", "confirmed");
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ rsvps: data ?? [] });
});
const rsvpSchema = zod_1.z.object({
    event_id: zod_1.z.string(),
    guests: zod_1.z.number().int().min(1).max(10).default(1),
    notes: zod_1.z.string().optional(),
});
router.post("/rsvps", auth_js_1.requireAuth, async (req, res) => {
    const parsed = rsvpSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const event = (0, events_js_1.getEvent)(parsed.data.event_id);
    if (!event) {
        res.status(404).json({ error: "Event not found" });
        return;
    }
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("event_rsvps")
        .upsert({
        user_id: req.user.id,
        event_id: event.id,
        event_title: event.title,
        event_date: event.date,
        guests: parsed.data.guests,
        notes: parsed.data.notes?.trim() || null,
        status: "confirmed",
    }, { onConflict: "user_id,event_id" })
        .select()
        .single();
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ rsvp: data });
});
router.delete("/rsvps/:eventId", auth_js_1.requireAuth, async (req, res) => {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { error } = await supabase
        .from("event_rsvps")
        .update({ status: "cancelled" })
        .eq("user_id", req.user.id)
        .eq("event_id", req.params.eventId);
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ ok: true });
});
exports.default = router;
