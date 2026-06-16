import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
    res.json({
        status: "ok",
        service: "maison-rouge-api",
        version: "1.0.0",
        runtime: "express",
    });
});

export default router;
