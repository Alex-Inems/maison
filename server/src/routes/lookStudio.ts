import { Router } from "express";
import { z } from "zod";
import {
    computeHarmony,
    suggestComplements,
    autoCompleteLook,
    OCCASIONS,
} from "../services/lookEngine.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { userClient } from "../lib/supabase.js";

const router = Router();

router.get("/occasions", (_req, res) => {
    res.json({ occasions: OCCASIONS });
});

const lookSchema = z.object({
    pieceIds: z.array(z.string()).min(0).max(8),
    occasion: z.string().default("gala"),
});

router.post("/harmony", (req, res) => {
    const parsed = lookSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    res.json(computeHarmony(parsed.data.pieceIds, parsed.data.occasion));
});

router.post("/suggest", (req, res) => {
    const parsed = lookSchema.extend({ limit: z.number().int().min(1).max(8).optional() }).safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const suggestions = suggestComplements(
        parsed.data.pieceIds,
        parsed.data.occasion,
        parsed.data.limit ?? 4
    );
    res.json({ suggestions });
});

router.post("/compose", (req, res) => {
    const parsed = lookSchema.extend({ maxPieces: z.number().int().min(1).max(6).optional() }).safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const pieceIds = autoCompleteLook(
        parsed.data.pieceIds,
        parsed.data.occasion,
        parsed.data.maxPieces ?? 4
    );
    const harmony = computeHarmony(pieceIds, parsed.data.occasion);
    res.json({ pieceIds, harmony });
});

const saveSchema = z.object({
    name: z.string().min(1),
    occasion: z.string(),
    item_ids: z.array(z.string()).min(1),
    harmony_score: z.number().int().min(0).max(100),
});

router.get("/saved", requireAuth, async (req: AuthedRequest, res) => {
    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("saved_looks")
        .select("*")
        .eq("user_id", req.user!.id)
        .order("created_at", { ascending: false });

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ looks: data ?? [] });
});

router.post("/saved", requireAuth, async (req: AuthedRequest, res) => {
    const parsed = saveSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }

    const supabase = userClient(req.accessToken!);
    const { data, error } = await supabase
        .from("saved_looks")
        .insert({ user_id: req.user!.id, ...parsed.data })
        .select()
        .single();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    res.json({ look: data });
});

export default router;
