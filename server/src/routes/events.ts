import { Router } from "express";
import { z } from "zod";
import { MAISON_EVENTS, getEvent } from "../services/events.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { userClient } from "../lib/supabase.js";

const router = Router();

router.get("/events", (_req, res) => {
    res.json({ events: MAISON_EVENTS });
});

router.get("/rsvps", requireAuth, async (req: AuthedRequest, res) => {
    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("event_rsvps")
        .select("*")
        .eq("user_id", req.user!.id)
        .eq("status", "confirmed");

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ rsvps: data ?? [] });
});

const rsvpSchema = z.object({
    event_id: z.string(),
    guests: z.number().int().min(1).max(10).default(1),
    notes: z.string().optional(),
});

router.post("/rsvps", requireAuth, async (req: AuthedRequest, res) => {
    const parsed = rsvpSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }

    const event = getEvent(parsed.data.event_id);
    if (!event) {
        res.status(404).json({ error: "Event not found" });
        return;
    }

    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("event_rsvps")
        .upsert(
            {
                user_id: req.user!.id,
                event_id: event.id,
                event_title: event.title,
                event_date: event.date,
                guests: parsed.data.guests,
                notes: parsed.data.notes?.trim() || null,
                status: "confirmed",
            },
            { onConflict: "user_id,event_id" }
        )
        .select()
        .single();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ rsvp: data });
});

router.delete("/rsvps/:eventId", requireAuth, async (req: AuthedRequest, res) => {
    const supabase = userClient(req.accessToken!);
    const { error } = await supabase
        .from("event_rsvps")
        .update({ status: "cancelled" })
        .eq("user_id", req.user!.id)
        .eq("event_id", req.params.eventId);

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ ok: true });
});

export default router;
