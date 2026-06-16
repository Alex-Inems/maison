/** Look Studio types — engine runs on Express API */

import type { CatalogPiece } from "@/lib/catalog";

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
