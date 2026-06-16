"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const styleDna_js_1 = require("../services/styleDna.js");
const catalog_js_1 = require("../services/catalog.js");
const auth_js_1 = require("../middleware/auth.js");
const supabase_js_1 = require("../lib/supabase.js");
const router = (0, express_1.Router)();
router.get("/questions", (_req, res) => {
    res.json({ questions: styleDna_js_1.STYLE_QUESTIONS, total: styleDna_js_1.STYLE_QUESTIONS.length });
});
const computeSchema = zod_1.z.object({
    answers: zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().min(0)),
});
router.post("/compute", (req, res) => {
    const parsed = computeSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const scores = (0, styleDna_js_1.computeStyleScores)(parsed.data.answers);
    const archetype = (0, styleDna_js_1.resolveArchetype)(scores);
    const capsuleIds = (0, styleDna_js_1.curateCapsule)(archetype);
    const capsule = capsuleIds.map((id) => (0, catalog_js_1.getPiece)(id)).filter(Boolean);
    res.json({
        archetype,
        scores,
        dimensions: (0, styleDna_js_1.scoresToDimensions)(scores),
        capsuleIds,
        capsule,
    });
});
const profileSchema = zod_1.z.object({
    archetype: zod_1.z.string(),
    archetype_name: zod_1.z.string(),
    scores: zod_1.z.record(zod_1.z.string(), zod_1.z.number()),
    answers: zod_1.z.record(zod_1.z.string(), zod_1.z.number()),
    capsule_ids: zod_1.z.array(zod_1.z.string()),
});
router.get("/profile", auth_js_1.requireAuth, async (req, res) => {
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("style_profiles")
        .select("*")
        .eq("user_id", req.user.id)
        .maybeSingle();
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ profile: data });
});
router.put("/profile", auth_js_1.requireAuth, async (req, res) => {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const supabase = (0, supabase_js_1.userClient)(req.accessToken);
    const { data, error } = await supabase
        .from("style_profiles")
        .upsert({ user_id: req.user.id, ...parsed.data, updated_at: new Date().toISOString() }, { onConflict: "user_id" })
        .select()
        .single();
    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ profile: data });
});
router.get("/catalog-preview", (_req, res) => {
    res.json({ pieces: catalog_js_1.CATALOG.length, sample: catalog_js_1.CATALOG.slice(0, 3) });
});
exports.default = router;
