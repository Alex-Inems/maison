"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const auth_js_1 = require("../middleware/auth.js");
const supabase_js_1 = require("../lib/supabase.js");
const router = (0, express_1.Router)();
const BOOKING_SERVICES = [
    "Private Styling Session",
    "Haute Couture Fitting",
    "Boutique Appointment",
    "Collection Preview",
    "Alterations Consultation",
];
const BOOKING_TIMES = [
    "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
    "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];
router.get("/options", (_req, res) => {
    res.json({ services: BOOKING_SERVICES, times: BOOKING_TIMES });
});
router.get("/", auth_js_1.requireAuth, async (req, res) => {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", req.user.id)
        .order("appointment_date", { ascending: true });
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ bookings: data ?? [] });
});
const bookingSchema = zod_1.z.object({
    service_type: zod_1.z.string().min(1),
    appointment_date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    appointment_time: zod_1.z.string().min(1),
    notes: zod_1.z.string().optional(),
});
router.post("/", auth_js_1.requireAuth, async (req, res) => {
    const parsed = bookingSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("bookings")
        .insert({
        user_id: req.user.id,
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
exports.default = router;
