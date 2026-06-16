export type PieceCategory = "evening" | "outerwear" | "tailoring" | "rtw" | "accessories" | "essentials";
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
export declare const CATALOG: CatalogPiece[];
export declare function getPiece(id: string): CatalogPiece | undefined;
