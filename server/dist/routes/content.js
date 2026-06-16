"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const homepage_js_1 = require("../content/homepage.js");
const images_js_1 = require("../data/images.js");
const router = (0, express_1.Router)();
router.get("/homepage", (_req, res) => {
    res.json({
        featured: homepage_js_1.FEATURED_ITEMS,
        trending: homepage_js_1.TRENDING_ITEMS,
        categories: homepage_js_1.CATEGORIES,
        journal: homepage_js_1.JOURNAL_STORIES,
        lookbook: homepage_js_1.LOOKBOOK,
        values: homepage_js_1.VALUES,
        philosophy: homepage_js_1.PHILOSOPHY,
    });
});
router.get("/new-season", (_req, res) => {
    res.json({ products: homepage_js_1.NEW_SEASON_PRODUCTS });
});
router.get("/collections", (_req, res) => {
    res.json({ collections: homepage_js_1.COLLECTIONS_PAGE });
});
router.get("/editorial", (_req, res) => {
    res.json({ stories: homepage_js_1.EDITORIAL_STORIES });
});
router.get("/images", (_req, res) => {
    res.json({ images: images_js_1.IMAGES });
});
exports.default = router;
