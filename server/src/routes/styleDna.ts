import { Router } from "express";
import { z } from "zod";
import {
    STYLE_QUESTIONS,
    computeStyleScores,
    resolveArchetype,
    curateCapsule,
    scoresToDimensions,
} from "../services/styleDna.js";
import { CATALOG, getPiece } from "../services/catalog.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { userClient } from "../lib/supabase.js";

const router = Router();

router.get("/questions", (_req, res) => {
    res.json({ questions: STYLE_QUESTIONS, total: STYLE_QUESTIONS.length });
});

const computeSchema = z.object({
    answers: z.record(z.string(), z.number().int().min(0)),
});

router.post("/compute", (req, res) => {
    const parsed = computeSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }

    const scores = computeStyleScores(parsed.data.answers);
    const archetype = resolveArchetype(scores);
    const capsuleIds = curateCapsule(archetype);
    const capsule = capsuleIds.map((id) => getPiece(id)).filter(Boolean);

    res.json({
        archetype,
        scores,
        dimensions: scoresToDimensions(scores),
        capsuleIds,
        capsule,
    });
});

const profileSchema = z.object({
    archetype: z.string(),
    archetype_name: z.string(),
    scores: z.record(z.string(), z.number()),
    answers: z.record(z.string(), z.number()),
    capsule_ids: z.array(z.string()),
});

router.get("/profile", requireAuth, async (req: AuthedRequest, res) => {
    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("style_profiles")
        .select("*")
        .eq("user_id", req.user!.id)
        .maybeSingle();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ profile: data });
});

router.put("/profile", requireAuth, async (req: AuthedRequest, res) => {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }

    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("style_profiles")
        .upsert(
            { user_id: req.user!.id, ...parsed.data, updated_at: new Date().toISOString() },
            { onConflict: "user_id" }
        )
        .select()
        .single();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ profile: data });
});

router.get("/catalog-preview", (_req, res) => {
    res.json({ pieces: CATALOG.length, sample: CATALOG.slice(0, 3) });
});

export default router;
