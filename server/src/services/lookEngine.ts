import type { CatalogPiece, ColorFamily } from "./catalog.js";
import { CATALOG, getPiece } from "./catalog.js";

const HARMONY_MATRIX: Record<ColorFamily, Record<ColorFamily, number>> = {
    crimson: { crimson: 70, noir: 95, gold: 98, ivory: 85, stone: 60 },
    noir: { crimson: 95, noir: 75, gold: 90, ivory: 98, stone: 88 },
    gold: { crimson: 98, noir: 90, gold: 65, ivory: 92, stone: 80 },
    ivory: { crimson: 85, noir: 98, gold: 92, ivory: 70, stone: 95 },
    stone: { crimson: 60, noir: 88, gold: 80, ivory: 95, stone: 72 },
};

const CATEGORY_SLOTS: Record<string, string[]> = {
    evening: ["tailoring", "accessories", "outerwear"],
    tailoring: ["essentials", "accessories", "outerwear"],
    outerwear: ["rtw", "essentials", "accessories"],
    rtw: ["essentials", "accessories", "outerwear"],
    essentials: ["tailoring", "rtw", "accessories"],
    accessories: ["evening", "tailoring", "rtw"],
};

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

function colorHarmony(a: ColorFamily, b: ColorFamily): number {
    return HARMONY_MATRIX[a]?.[b] ?? 70;
}

function averageColorHarmony(pieces: CatalogPiece[]): number {
    if (pieces.length < 2) return 100;
    let total = 0;
    let pairs = 0;
    for (let i = 0; i < pieces.length; i++) {
        for (let j = i + 1; j < pieces.length; j++) {
            const best = Math.max(
                ...pieces[i].colors.flatMap((c1) =>
                    pieces[j].colors.map((c2) => colorHarmony(c1, c2))
                )
            );
            total += best;
            pairs++;
        }
    }
    return pairs ? total / pairs : 100;
}

function categoryBalance(pieces: CatalogPiece[]): number {
    const categories = new Set(pieces.map((p) => p.category));
    const hasAnchor = pieces.length >= 1;
    const hasComplement = categories.size >= 2;
    const hasAccessory = categories.has("accessories");
    if (!hasAnchor) return 0;
    if (pieces.length === 1) return 72;
    if (hasComplement && hasAccessory) return 98;
    if (hasComplement) return 88;
    return 65;
}

function occasionAlignment(pieces: CatalogPiece[], occasion: string): number {
    if (!occasion || pieces.length === 0) return 80;
    const matches = pieces.filter((p) => p.occasions.includes(occasion)).length;
    return Math.round((matches / pieces.length) * 100);
}

export function computeHarmony(pieceIds: string[], occasion: string): HarmonyResult {
    const pieces = pieceIds.map(getPiece).filter(Boolean) as CatalogPiece[];
    if (pieces.length === 0) {
        return { score: 0, verdict: "Empty canvas", insight: "Select a hero piece to begin your look." };
    }

    const color = averageColorHarmony(pieces);
    const balance = categoryBalance(pieces);
    const occasionScore = occasionAlignment(pieces, occasion);
    const score = Math.round(color * 0.4 + balance * 0.35 + occasionScore * 0.25);

    let verdict = "Harmonious";
    let insight = "A cohesive look with balanced proportion and palette.";

    if (score >= 92) {
        verdict = "Maison Perfect";
        insight = "Editorial-ready. Color, category, and occasion align with couture-house standards.";
    } else if (score >= 80) {
        verdict = "Refined";
        insight = "Strong foundation — consider one textural contrast to elevate further.";
    } else if (score >= 65) {
        verdict = "Experimental";
        insight = "Intentional tension can work — add a neutral accessory to anchor the palette.";
    } else {
        verdict = "Recompose";
        insight = "Categories or colors are competing. Swap one piece for a complementary category.";
    }

    return { score, verdict, insight };
}

export function suggestComplements(
    selectedIds: string[],
    occasion: string,
    limit = 4
): StylistSuggestion[] {
    const selected = selectedIds.map(getPiece).filter(Boolean) as CatalogPiece[];
    const selectedSet = new Set(selectedIds);
    const anchor = selected[0];
    if (!anchor) return [];

    const targetCategories = CATEGORY_SLOTS[anchor.category] ?? ["accessories", "essentials"];
    const selectedCategories = new Set(selected.map((p) => p.category));

    return CATALOG.filter((p) => !selectedSet.has(p.id))
        .map((piece) => {
            let score = 50;
            const reasons: string[] = [];

            if (targetCategories.includes(piece.category) && !selectedCategories.has(piece.category)) {
                score += 28;
                reasons.push(`Completes your ${anchor.category} anchor`);
            }

            const colorScore = Math.max(
                ...anchor.colors.flatMap((c1) => piece.colors.map((c2) => colorHarmony(c1, c2)))
            );
            if (colorScore >= 90) {
                score += 22;
                reasons.push("Palette harmony");
            } else if (colorScore >= 80) {
                score += 12;
            }

            if (occasion && piece.occasions.includes(occasion)) {
                score += 15;
                reasons.push(`Suited for ${occasion}`);
            }

            const tagOverlap = piece.styleTags.filter((t) => anchor.styleTags.includes(t)).length;
            if (tagOverlap > 0) {
                score += tagOverlap * 6;
                reasons.push("Matches your style DNA");
            }

            return {
                piece,
                score,
                reason: reasons[0] ?? "Curated complement",
            };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

export function autoCompleteLook(selectedIds: string[], occasion: string, maxPieces = 4): string[] {
    const result = [...selectedIds];
    while (result.length < maxPieces) {
        const suggestions = suggestComplements(result, occasion, 1);
        const next = suggestions[0]?.piece;
        if (!next || result.includes(next.id)) break;
        result.push(next.id);
    }
    return result;
}

export const OCCASIONS = [
    { id: "gala", label: "Gala Evening" },
    { id: "business", label: "Boardroom" },
    { id: "riviera", label: "Riviera Day" },
    { id: "couture", label: "Couture Week" },
    { id: "evening", label: "Private Dinner" },
    { id: "day", label: "Maison Day" },
] as const;
