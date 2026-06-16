import type { StyleTag } from "./catalog.js";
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
export declare const STYLE_QUESTIONS: QuizQuestion[];
export declare const ARCHETYPES: StyleArchetype[];
export declare function computeStyleScores(answers: Record<string, number>): Record<StyleTag, number>;
export declare function resolveArchetype(scores: Record<StyleTag, number>): StyleArchetype;
export declare function curateCapsule(archetype: StyleArchetype, limit?: number): string[];
export declare function scoresToDimensions(scores: Record<StyleTag, number>): StyleDimension[];
