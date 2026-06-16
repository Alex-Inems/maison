"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const catalog_js_1 = require("../services/catalog.js");
const router = (0, express_1.Router)();
router.get("/", (_req, res) => {
    res.json({ catalog: catalog_js_1.CATALOG, count: catalog_js_1.CATALOG.length });
});
router.get("/:id", (req, res) => {
    const piece = catalog_js_1.CATALOG.find((p) => p.id === req.params.id);
    if (!piece) {
        res.status(404).json({ error: "Piece not found" });
        return;
    }
    res.json(piece);
});
exports.default = router;
