import { Router } from "express";
import {
    FEATURED_ITEMS,
    TRENDING_ITEMS,
    CATEGORIES,
    JOURNAL_STORIES,
    LOOKBOOK,
    VALUES,
    PHILOSOPHY,
    NEW_SEASON_PRODUCTS,
    COLLECTIONS_PAGE,
    EDITORIAL_STORIES,
} from "../content/homepage.js";
import { IMAGES } from "../data/images.js";

const router = Router();

router.get("/homepage", (_req, res) => {
    res.json({
        featured: FEATURED_ITEMS,
        trending: TRENDING_ITEMS,
        categories: CATEGORIES,
        journal: JOURNAL_STORIES,
        lookbook: LOOKBOOK,
        values: VALUES,
        philosophy: PHILOSOPHY,
    });
});

router.get("/new-season", (_req, res) => {
    res.json({ products: NEW_SEASON_PRODUCTS });
});

router.get("/collections", (_req, res) => {
    res.json({ collections: COLLECTIONS_PAGE });
});

router.get("/editorial", (_req, res) => {
    res.json({ stories: EDITORIAL_STORIES });
});

router.get("/images", (_req, res) => {
    res.json({ images: IMAGES });
});

export default router;
