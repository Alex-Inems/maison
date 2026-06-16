"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EDITORIAL_STORIES = exports.COLLECTIONS_PAGE = exports.NEW_SEASON_PRODUCTS = exports.PHILOSOPHY = exports.VALUES = exports.LOOKBOOK = exports.JOURNAL_STORIES = exports.CATEGORIES = exports.TRENDING_ITEMS = exports.FEATURED_ITEMS = void 0;
const images_js_1 = require("../data/images.js");
exports.FEATURED_ITEMS = [
    { image: images_js_1.IMAGES.featuredCrimson, title: "Crimson Elegance", category: "Evening Wear", price: "2,890" },
    { image: images_js_1.IMAGES.featuredNoir, title: "Noir Classique", category: "Tailoring", price: "3,450" },
    { image: images_js_1.IMAGES.featuredGolden, title: "Golden Hour", category: "Accessories", price: "890" },
];
exports.TRENDING_ITEMS = [
    { image: images_js_1.IMAGES.trendingVelvet, name: "The Velvet Blazer", category: "Ready to Wear", price: "1,295", badge: true },
    { image: images_js_1.IMAGES.trendingSilk, name: "Silk Column Dress", category: "Evening", price: "2,450", badge: false },
    { image: images_js_1.IMAGES.trendingLinen, name: "Linen Trench", category: "Outerwear", price: "1,890", badge: false },
    { image: images_js_1.IMAGES.trendingCashmere, name: "Cashmere Cape", category: "Accessories", price: "980", badge: false },
];
exports.CATEGORIES = [
    { name: "Women", photo: images_js_1.IMAGES.categoryWomen },
    { name: "Men", photo: images_js_1.IMAGES.categoryMen },
    { name: "Accessories", photo: images_js_1.IMAGES.categoryAccessories },
];
exports.JOURNAL_STORIES = [
    {
        title: "The Architecture of Silk",
        description: "An exploration of structure and fluidity in our latest couture pieces.",
        image: images_js_1.IMAGES.journalArchitecture,
        number: "01",
    },
    {
        title: "Morning in Marais",
        description: "Chasing the early light through the historic streets of Paris with our Ready-to-Wear line.",
        image: images_js_1.IMAGES.journalMarais,
        number: "02",
    },
    {
        title: "Craftsmanship & Legacy",
        description: "Meet the artisans who have spent decades perfecting the art of French tailoring.",
        image: images_js_1.IMAGES.journalCraft,
        number: "03",
    },
];
exports.LOOKBOOK = [
    { photo: images_js_1.IMAGES.lookbookMain, alt: "Lookbook 1", label: "View Look 01", large: true },
    { photo: images_js_1.IMAGES.lookbookTwo, alt: "Lookbook 2" },
    { photo: images_js_1.IMAGES.lookbookThree, alt: "Lookbook 3" },
    { photo: images_js_1.IMAGES.lookbookFour, alt: "Lookbook 4", wide: true },
];
exports.VALUES = [
    { title: "Craftsmanship", desc: "Every garment is meticulously crafted by master artisans in our atelier.", photo: images_js_1.IMAGES.valueCraft },
    { title: "Sustainability", desc: "We source only the finest ethical materials, ensuring beauty with responsibility.", photo: images_js_1.IMAGES.valueSustain },
    { title: "Exclusivity", desc: "Limited productions ensure each piece remains unique and coveted.", photo: images_js_1.IMAGES.valueExclusive },
];
exports.PHILOSOPHY = {
    headline: "Elegance is not about being noticed, it's about being remembered.",
    body: "At Maison Rouge, we believe true luxury lies in the intersection of heritage craftsmanship and contemporary vision. Each piece is conceived as a work of art — designed to transcend seasons and speak to the discerning few who understand that style is eternal.",
    pillars: [
        { title: "Heritage", text: "A century of French tailoring tradition informs every stitch." },
        { title: "Innovation", text: "We push boundaries while honoring the codes of haute couture." },
        { title: "Intimacy", text: "Every client relationship is personal, private, and enduring." },
    ],
};
exports.NEW_SEASON_PRODUCTS = [
    { id: 1, name: "Silk Drape Gown", price: "4,200", image: images_js_1.IMAGES.newSeasonProduct1, category: "Evening" },
    { id: 2, name: "Sculpted Wool Coat", price: "3,850", image: images_js_1.IMAGES.newSeasonProduct2, category: "Outerwear" },
    { id: 3, name: "Crimson Velvet Suit", price: "5,400", image: images_js_1.IMAGES.newSeasonProduct3, category: "Tailoring" },
    { id: 4, name: "Organza Pleat Skirt", price: "2,100", image: images_js_1.IMAGES.newSeasonProduct4, category: "Ready-to-Wear" },
    { id: 5, name: "Midnight Clutch", price: "1,250", image: images_js_1.IMAGES.newSeasonProduct5, category: "Accessories" },
    { id: 6, name: "Satin Wrap Top", price: "980", image: images_js_1.IMAGES.newSeasonProduct6, category: "Essentials" },
];
exports.COLLECTIONS_PAGE = [
    { id: "haute-couture", title: "Haute Couture", year: "Spring 2026", image: images_js_1.IMAGES.collectionHaute, description: "The pinnacle of craftsmanship. One-of-a-kind masterpieces hand-sewn in our Paris atelier.", count: 24 },
    { id: "ready-to-wear", title: "Ready-to-Wear", year: "Autumn/Winter 2026", image: images_js_1.IMAGES.collectionRtw, description: "Timeless elegance for the modern woman. Sophisticated silhouettes for every occasion.", count: 56 },
    { id: "accessories", title: "Accessories", year: "Permanent Collection", image: images_js_1.IMAGES.collectionAcc, description: "The finishing touch. Sculptural bags, fine jewelry, and artisanal leather goods.", count: 32 },
];
exports.EDITORIAL_STORIES = [
    { id: 1, title: "The Return of Opulence", category: "Fashion Story", image: images_js_1.IMAGES.editorialStory1, date: "May 12, 2026", author: "Elena Rossi", excerpt: "How the post-minimalist era is embracing heavy fabrics, intricate embroidery, and a return to maximalist glam." },
    { id: 2, title: "Behind the Seams: The Crimson Silk", category: "Atelier", image: images_js_1.IMAGES.editorialStory2, date: "May 08, 2026", author: "Jean-Pierre Lebrun", excerpt: "A look into the 400-hour process of creating our signature Renaissance gown." },
    { id: 3, title: "The Modern Muse", category: "Interview", image: images_js_1.IMAGES.editorialStory3, date: "April 28, 2026", author: "Sarah Jenkins", excerpt: "Talking to Isabella Laurent about the intersection of digital identity and physical luxury." },
];
