import { Router } from "express";
import { CATALOG } from "../services/catalog.js";

const router = Router();

router.get("/", (_req, res) => {
    res.json({ catalog: CATALOG, count: CATALOG.length });
});

router.get("/:id", (req, res) => {
    const piece = CATALOG.find((p) => p.id === req.params.id);
    if (!piece) {
        res.status(404).json({ error: "Piece not found" });
        return;
    }
    res.json(piece);
});

export default router;
