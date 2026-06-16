"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get("/", (_req, res) => {
    res.json({
        status: "ok",
        service: "maison-rouge-api",
        version: "1.0.0",
        runtime: "express",
    });
});
exports.default = router;
