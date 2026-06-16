"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CATALOG = void 0;
exports.getPiece = getPiece;
const images_js_1 = require("../data/images.js");
exports.CATALOG = [
    { id: "silk-drape-gown", name: "Silk Drape Gown", price: 4200, image: images_js_1.IMAGES.newSeasonProduct1, category: "evening", colors: ["crimson", "noir"], occasions: ["gala", "couture", "evening"], styleTags: ["romantic", "bold"] },
    { id: "sculpted-wool-coat", name: "Sculpted Wool Coat", price: 3850, image: images_js_1.IMAGES.newSeasonProduct2, category: "outerwear", colors: ["stone", "noir"], occasions: ["business", "riviera", "day"], styleTags: ["minimal", "heritage"] },
    { id: "crimson-velvet-suit", name: "Crimson Velvet Suit", price: 5400, image: images_js_1.IMAGES.newSeasonProduct3, category: "tailoring", colors: ["crimson", "noir"], occasions: ["business", "gala", "couture"], styleTags: ["bold", "heritage"] },
    { id: "organza-pleat-skirt", name: "Organza Pleat Skirt", price: 2100, image: images_js_1.IMAGES.newSeasonProduct4, category: "rtw", colors: ["ivory", "gold"], occasions: ["riviera", "day", "evening"], styleTags: ["romantic", "minimal"] },
    { id: "midnight-clutch", name: "Midnight Clutch", price: 1250, image: images_js_1.IMAGES.newSeasonProduct5, category: "accessories", colors: ["noir", "gold"], occasions: ["gala", "evening", "couture"], styleTags: ["minimal", "bold"] },
    { id: "satin-wrap-top", name: "Satin Wrap Top", price: 980, image: images_js_1.IMAGES.newSeasonProduct6, category: "essentials", colors: ["ivory", "stone"], occasions: ["day", "riviera", "business"], styleTags: ["minimal", "romantic"] },
    { id: "velvet-blazer", name: "The Velvet Blazer", price: 1295, image: images_js_1.IMAGES.trendingVelvet, category: "tailoring", colors: ["crimson", "noir"], occasions: ["business", "evening"], styleTags: ["bold", "heritage"] },
    { id: "silk-column-dress", name: "Silk Column Dress", price: 2450, image: images_js_1.IMAGES.trendingSilk, category: "evening", colors: ["noir", "ivory"], occasions: ["gala", "couture", "evening"], styleTags: ["minimal", "avant-garde"] },
    { id: "linen-trench", name: "Linen Trench", price: 1890, image: images_js_1.IMAGES.trendingLinen, category: "outerwear", colors: ["stone", "ivory"], occasions: ["riviera", "day"], styleTags: ["minimal", "heritage"] },
    { id: "cashmere-cape", name: "Cashmere Cape", price: 980, image: images_js_1.IMAGES.trendingCashmere, category: "accessories", colors: ["stone", "gold"], occasions: ["day", "riviera", "evening"], styleTags: ["heritage", "romantic"] },
    { id: "crimson-elegance", name: "Crimson Elegance Gown", price: 2890, image: images_js_1.IMAGES.featuredCrimson, category: "evening", colors: ["crimson", "gold"], occasions: ["gala", "couture"], styleTags: ["bold", "romantic"] },
    { id: "noir-classique", name: "Noir Classique Suit", price: 3450, image: images_js_1.IMAGES.featuredNoir, category: "tailoring", colors: ["noir", "ivory"], occasions: ["business", "couture"], styleTags: ["minimal", "heritage"] },
];
function getPiece(id) {
    return exports.CATALOG.find((p) => p.id === id);
}
