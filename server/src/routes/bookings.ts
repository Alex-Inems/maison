import { Router } from "express";
import { z } from "zod";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { userClient } from "../lib/supabase.js";

const router = Router();

const BOOKING_SERVICES = [
    "Private Styling Session",
    "Haute Couture Fitting",
    "Boutique Appointment",
    "Collection Preview",
    "Alterations Consultation",
] as const;

const BOOKING_TIMES = [
    "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
    "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
] as const;

router.get("/options", (_req, res) => {
    res.json({ services: BOOKING_SERVICES, times: BOOKING_TIMES });
});

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", req.user!.id)
        .order("appointment_date", { ascending: true });

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ bookings: data ?? [] });
});

const bookingSchema = z.object({
    service_type: z.string().min(1),
    appointment_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    appointment_time: z.string().min(1),
    notes: z.string().optional(),
});

router.post("/", requireAuth, async (req: AuthedRequest, res) => {
    const parsed = bookingSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }

    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("bookings")
        .insert({
            user_id: req.user!.id,
            service_type: parsed.data.service_type,
            appointment_date: parsed.data.appointment_date,
            appointment_time: parsed.data.appointment_time,
            notes: parsed.data.notes?.trim() || null,
        })
        .select()
        .single();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ booking: data });
});

export default router;
