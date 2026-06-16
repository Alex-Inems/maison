import type { CatalogPiece } from "./catalog.js";
export interface HarmonyResult {
    score: number;
    verdict: string;
    insight: string;
}
export interface StylistSuggestion {
    piece: CatalogPiece;
    reason: string;
    score: number;
}
export declare function computeHarmony(pieceIds: string[], occasion: string): HarmonyResult;
export declare function suggestComplements(selectedIds: string[], occasion: string, limit?: number): StylistSuggestion[];
export declare function autoCompleteLook(selectedIds: string[], occasion: string, maxPieces?: number): string[];
export declare const OCCASIONS: readonly [{
    readonly id: "gala";
    readonly label: "Gala Evening";
}, {
    readonly id: "business";
    readonly label: "Boardroom";
}, {
    readonly id: "riviera";
    readonly label: "Riviera Day";
}, {
    readonly id: "couture";
    readonly label: "Couture Week";
}, {
    readonly id: "evening";
    readonly label: "Private Dinner";
}, {
    readonly id: "day";
    readonly label: "Maison Day";
}];
