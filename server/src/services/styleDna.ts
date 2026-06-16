import type { StyleTag } from "./catalog.js";
import { CATALOG } from "./catalog.js";

export interface StyleDimension {
    key: string;
    label: string;
    value: number;
}

export interface StyleArchetype {
    id: string;
    name: string;
    tagline: string;
    description: string;
    dominantTags: StyleTag[];
    mood: string;
    curatorNote: string;
}

export interface QuizOption {
    label: string;
    weights: Partial<Record<StyleTag, number>>;
}

export interface QuizQuestion {
    id: string;
    prompt: string;
    subtitle: string;
    options: QuizOption[];
}

export const STYLE_QUESTIONS: QuizQuestion[] = [
    {
        id: "evening",
        prompt: "Your ideal Paris evening begins with…",
        subtitle: "Instinct, not itinerary.",
        options: [
            { label: "A candlelit salon at Place des Vosges", weights: { heritage: 3, romantic: 2 } },
            { label: "A rooftop at golden hour, champagne in hand", weights: { bold: 2, romantic: 2, minimal: 1 } },
            { label: "An underground gallery opening in Le Marais", weights: { "avant-garde": 3, bold: 2 } },
            { label: "A private dinner — just the table, the plate, the silence", weights: { minimal: 3, heritage: 1 } },
        ],
    },
    {
        id: "silhouette",
        prompt: "Which silhouette calls to you?",
        subtitle: "The body remembers what the eye approves.",
        options: [
            { label: "Architectural shoulders, clean lines", weights: { "avant-garde": 2, minimal: 2, bold: 1 } },
            { label: "Fluid drape, movement like water", weights: { romantic: 3, minimal: 1 } },
            { label: "Sculpted tailoring, razor precision", weights: { heritage: 2, minimal: 2, bold: 1 } },
            { label: "Oversized volume, deliberate drama", weights: { bold: 3, "avant-garde": 2 } },
        ],
    },
    {
        id: "palette",
        prompt: "Your signature palette?",
        subtitle: "Color is the first word you speak.",
        options: [
            { label: "Crimson & gold — unapologetic warmth", weights: { bold: 3, romantic: 2, heritage: 1 } },
            { label: "Noir & ivory — eternal contrast", weights: { minimal: 3, heritage: 2 } },
            { label: "Stone & sand — quiet luxury", weights: { minimal: 2, heritage: 2, romantic: 1 } },
            { label: "Unexpected pairings — rules are suggestions", weights: { "avant-garde": 3, bold: 2 } },
        ],
    },
    {
        id: "fabric",
        prompt: "The fabric at your fingertips?",
        subtitle: "Touch reveals truth.",
        options: [
            { label: "Weightless silk that catches light", weights: { romantic: 2, minimal: 2 } },
            { label: "Structured wool with heritage weight", weights: { heritage: 3, minimal: 1 } },
            { label: "Liquid velvet — depth and shadow", weights: { bold: 2, romantic: 2, heritage: 1 } },
            { label: "Technical organza, almost unreal", weights: { "avant-garde": 3, minimal: 1 } },
        ],
    },
    {
        id: "legacy",
        prompt: "What do you want your wardrobe to say in ten years?",
        subtitle: "Legacy is a slow garment.",
        options: [
            { label: "I invested in craft that outlasts trends", weights: { heritage: 3, minimal: 2 } },
            { label: "I was fearless when others hesitated", weights: { bold: 3, "avant-garde": 1 } },
            { label: "I chose beauty over noise", weights: { minimal: 3, romantic: 1 } },
            { label: "I rewrote the rules of elegance", weights: { "avant-garde": 3, bold: 2 } },
        ],
    },
    {
        id: "ritual",
        prompt: "Your getting-ready ritual?",
        subtitle: "Ceremony precedes confidence.",
        options: [
            { label: "One statement piece, everything else recedes", weights: { minimal: 3, bold: 1 } },
            { label: "Layered textures, each piece tells a chapter", weights: { heritage: 2, romantic: 2 } },
            { label: "Full look mapped the night before — no surprises", weights: { heritage: 2, minimal: 2 } },
            { label: "Improvised until the mirror says yes", weights: { "avant-garde": 2, bold: 2, romantic: 1 } },
        ],
    },
];

export const ARCHETYPES: StyleArchetype[] = [
    {
        id: "heritage-classicist",
        name: "The Heritage Classicist",
        tagline: "Time is your tailor.",
        description: "You gravitate toward enduring silhouettes, impeccable construction, and pieces that whisper rather than shout.",
        dominantTags: ["heritage", "minimal"],
        mood: "Place Vendôme at dawn",
        curatorNote: "Invest in tailoring and outerwear with provenance. Let one vintage brooch anchor a modern silhouette.",
    },
    {
        id: "crimson-romantic",
        name: "The Crimson Romantic",
        tagline: "Passion, cut precisely.",
        description: "You believe luxury is sensory — drape, warmth, the way crimson catches candlelight.",
        dominantTags: ["romantic", "bold"],
        mood: "Opera foyer, first act",
        curatorNote: "Build around evening pieces with movement. Pair dramatic gowns with restrained accessories.",
    },
    {
        id: "noir-architect",
        name: "The Noir Architect",
        tagline: "Structure is seduction.",
        description: "Clean lines, monochrome discipline, and the confidence of negative space define your aesthetic.",
        dominantTags: ["minimal", "avant-garde"],
        mood: "A concrete atelier in the 16th",
        curatorNote: "Favor column silhouettes and precise tailoring. One texture break — satin against wool — is enough.",
    },
    {
        id: "golden-socialite",
        name: "The Golden Hour Socialite",
        tagline: "Arrive luminous.",
        description: "You dress for the room you'll enter — and the room adjusts.",
        dominantTags: ["bold", "romantic"],
        mood: "Rooftop terrace, sunset hour",
        curatorNote: "Anchor with a signature bold piece each season. Balance heat with neutral essentials.",
    },
    {
        id: "avant-poet",
        name: "The Avant-Garde Poet",
        tagline: "Elegance, reimagined.",
        description: "Convention is a starting point you politely decline. Your wardrobe is a living editorial.",
        dominantTags: ["avant-garde", "bold"],
        mood: "Palais de Tokyo, private view",
        curatorNote: "Mix unexpected categories. Let one sculptural piece carry the narrative — edit ruthlessly elsewhere.",
    },
    {
        id: "minimal-muse",
        name: "The Minimal Muse",
        tagline: "Less, infinitely more.",
        description: "You edit until only essence remains. Every piece earns its place through proportion and purity.",
        dominantTags: ["minimal", "heritage"],
        mood: "A white gallery, single sculpture",
        curatorNote: "Curate a capsule of fewer than twelve pieces. Quality of line over quantity of options.",
    },
];

const TAG_KEYS: StyleTag[] = ["minimal", "bold", "heritage", "avant-garde", "romantic"];

export function computeStyleScores(answers: Record<string, number>): Record<StyleTag, number> {
    const scores: Record<StyleTag, number> = {
        minimal: 0,
        bold: 0,
        heritage: 0,
        "avant-garde": 0,
        romantic: 0,
    };

    for (const question of STYLE_QUESTIONS) {
        const optionIndex = answers[question.id];
        if (optionIndex === undefined) continue;
        const option = question.options[optionIndex];
        for (const [tag, weight] of Object.entries(option.weights)) {
            scores[tag as StyleTag] += weight ?? 0;
        }
    }

    const max = Math.max(...Object.values(scores), 1);
    for (const tag of TAG_KEYS) {
        scores[tag] = Math.round((scores[tag] / max) * 100);
    }
    return scores;
}

export function resolveArchetype(scores: Record<StyleTag, number>): StyleArchetype {
    let best = ARCHETYPES[0];
    let bestScore = -1;

    for (const archetype of ARCHETYPES) {
        const score = archetype.dominantTags.reduce((sum, tag) => sum + scores[tag], 0);
        if (score > bestScore) {
            bestScore = score;
            best = archetype;
        }
    }
    return best;
}

export function curateCapsule(archetype: StyleArchetype, limit = 6): string[] {
    return CATALOG.filter((piece) =>
        piece.styleTags.some((tag) => archetype.dominantTags.includes(tag))
    )
        .sort((a, b) => {
            const aMatch = a.styleTags.filter((t) => archetype.dominantTags.includes(t)).length;
            const bMatch = b.styleTags.filter((t) => archetype.dominantTags.includes(t)).length;
            return bMatch - aMatch;
        })
        .slice(0, limit)
        .map((p) => p.id);
}

export function scoresToDimensions(scores: Record<StyleTag, number>): StyleDimension[] {
    return TAG_KEYS.map((key) => ({
        key,
        label: key === "avant-garde" ? "Avant-Garde" : key.charAt(0).toUpperCase() + key.slice(1),
        value: scores[key],
    }));
}
