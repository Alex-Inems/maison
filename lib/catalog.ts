/** Catalog types — data served by Express API */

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
