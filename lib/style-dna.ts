/** Style DNA types — logic runs on Express API */

import type { StyleTag } from "@/lib/catalog";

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

export type { StyleTag };
