"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const lookEngine_js_1 = require("../services/lookEngine.js");
const auth_js_1 = require("../middleware/auth.js");
const supabase_js_1 = require("../lib/supabase.js");
const router = (0, express_1.Router)();
router.get("/occasions", (_req, res) => {
    res.json({ occasions: lookEngine_js_1.OCCASIONS });
});
const lookSchema = zod_1.z.object({
    pieceIds: zod_1.z.array(zod_1.z.string()).min(0).max(8),
    occasion: zod_1.z.string().default("gala"),
});
router.post("/harmony", (req, res) => {
    const parsed = lookSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    res.json((0, lookEngine_js_1.computeHarmony)(parsed.data.pieceIds, parsed.data.occasion));
});
router.post("/suggest", (req, res) => {
    const parsed = lookSchema.extend({ limit: zod_1.z.number().int().min(1).max(8).optional() }).safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const suggestions = (0, lookEngine_js_1.suggestComplements)(parsed.data.pieceIds, parsed.data.occasion, parsed.data.limit ?? 4);
    res.json({ suggestions });
});
router.post("/compose", (req, res) => {
    const parsed = lookSchema.extend({ maxPieces: zod_1.z.number().int().min(1).max(6).optional() }).safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const pieceIds = (0, lookEngine_js_1.autoCompleteLook)(parsed.data.pieceIds, parsed.data.occasion, parsed.data.maxPieces ?? 4);
    const harmony = (0, lookEngine_js_1.computeHarmony)(pieceIds, parsed.data.occasion);
    res.json({ pieceIds, harmony });
});
const saveSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    occasion: zod_1.z.string(),
    item_ids: zod_1.z.array(zod_1.z.string()).min(1),
    harmony_score: zod_1.z.number().int().min(0).max(100),
});
router.get("/saved", auth_js_1.requireAuth, async (req, res) => {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("saved_looks")
        .select("*")
        .eq("user_id", req.user.id)
        .order("created_at", { ascending: false });
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ looks: data ?? [] });
});
router.post("/saved", auth_js_1.requireAuth, async (req, res) => {
    const parsed = saveSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("saved_looks")
        .insert({ user_id: req.user.id, ...parsed.data })
        .select()
        .single();
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ look: data });
});
exports.default = router;
