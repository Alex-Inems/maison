import { IMAGES } from "../data/images.js";

export type PieceCategory =
    | "evening"
    | "outerwear"
    | "tailoring"
    | "rtw"
    | "accessories"
    | "essentials";

export type ColorFamily = "crimson" | "noir" | "gold" | "ivory" | "stone";

export type StyleTag = "minimal" | "bold" | "heritage" | "avant-garde" | "romantic";

export interface CatalogPiece {
    id: string;
    name: string;
    price: number;
    image: string;
    category: PieceCategory;
    colors: ColorFamily[];
    occasions: string[];
    styleTags: StyleTag[];
}

export const CATALOG: CatalogPiece[] = [
    { id: "silk-drape-gown", name: "Silk Drape Gown", price: 4200, image: IMAGES.newSeasonProduct1, category: "evening", colors: ["crimson", "noir"], occasions: ["gala", "couture", "evening"], styleTags: ["romantic", "bold"] },
    { id: "sculpted-wool-coat", name: "Sculpted Wool Coat", price: 3850, image: IMAGES.newSeasonProduct2, category: "outerwear", colors: ["stone", "noir"], occasions: ["business", "riviera", "day"], styleTags: ["minimal", "heritage"] },
    { id: "crimson-velvet-suit", name: "Crimson Velvet Suit", price: 5400, image: IMAGES.newSeasonProduct3, category: "tailoring", colors: ["crimson", "noir"], occasions: ["business", "gala", "couture"], styleTags: ["bold", "heritage"] },
    { id: "organza-pleat-skirt", name: "Organza Pleat Skirt", price: 2100, image: IMAGES.newSeasonProduct4, category: "rtw", colors: ["ivory", "gold"], occasions: ["riviera", "day", "evening"], styleTags: ["romantic", "minimal"] },
    { id: "midnight-clutch", name: "Midnight Clutch", price: 1250, image: IMAGES.newSeasonProduct5, category: "accessories", colors: ["noir", "gold"], occasions: ["gala", "evening", "couture"], styleTags: ["minimal", "bold"] },
    { id: "satin-wrap-top", name: "Satin Wrap Top", price: 980, image: IMAGES.newSeasonProduct6, category: "essentials", colors: ["ivory", "stone"], occasions: ["day", "riviera", "business"], styleTags: ["minimal", "romantic"] },
    { id: "velvet-blazer", name: "The Velvet Blazer", price: 1295, image: IMAGES.trendingVelvet, category: "tailoring", colors: ["crimson", "noir"], occasions: ["business", "evening"], styleTags: ["bold", "heritage"] },
    { id: "silk-column-dress", name: "Silk Column Dress", price: 2450, image: IMAGES.trendingSilk, category: "evening", colors: ["noir", "ivory"], occasions: ["gala", "couture", "evening"], styleTags: ["minimal", "avant-garde"] },
    { id: "linen-trench", name: "Linen Trench", price: 1890, image: IMAGES.trendingLinen, category: "outerwear", colors: ["stone", "ivory"], occasions: ["riviera", "day"], styleTags: ["minimal", "heritage"] },
    { id: "cashmere-cape", name: "Cashmere Cape", price: 980, image: IMAGES.trendingCashmere, category: "accessories", colors: ["stone", "gold"], occasions: ["day", "riviera", "evening"], styleTags: ["heritage", "romantic"] },
    { id: "crimson-elegance", name: "Crimson Elegance Gown", price: 2890, image: IMAGES.featuredCrimson, category: "evening", colors: ["crimson", "gold"], occasions: ["gala", "couture"], styleTags: ["bold", "romantic"] },
    { id: "noir-classique", name: "Noir Classique Suit", price: 3450, image: IMAGES.featuredNoir, category: "tailoring", colors: ["noir", "ivory"], occasions: ["business", "couture"], styleTags: ["minimal", "heritage"] },
];

export function getPiece(id: string): CatalogPiece | undefined {
    return CATALOG.find((p) => p.id === id);
}
