"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Share2, Save, RotateCcw, Loader2 } from "lucide-react";
import type { StyleArchetype, StyleDimension, QuizQuestion } from "@/lib/style-dna";
import type { CatalogPiece } from "@/lib/catalog";
import {
    fetchStyleQuestions,
    computeStyleDna,
    getStyleProfile,
    saveStyleProfile,
} from "@/lib/api/client";
import { useAuth } from "@/components/AuthContext";
import AuthModal from "@/components/AuthModal";
import { AnalyticsEvents, track } from "@/lib/analytics";

function RadarChart({ dimensions }: { dimensions: StyleDimension[] }) {
    const size = 280;
    const center = size / 2;
    const radius = 100;
    const angleStep = (2 * Math.PI) / dimensions.length;

    const point = (i: number, value: number) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = (value / 100) * radius;
        return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
    };

    const dataPoints = dimensions.map((d, i) => point(i, d.value));
    const polygon = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

    return (
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[280px] mx-auto">
            {[25, 50, 75, 100].map((level) => {
                const ring = dimensions.map((_, i) => {
                    const p = point(i, level);
                    return `${p.x},${p.y}`;
                }).join(" ");
                return <polygon key={level} points={ring} fill="none" stroke="#e5e5e5" strokeWidth="1" />;
            })}
            {dimensions.map((d, i) => {
                const outer = point(i, 100);
                const label = point(i, 118);
                return (
                    <g key={d.label}>
                        <line x1={center} y1={center} x2={outer.x} y2={outer.y} stroke="#f0f0f0" strokeWidth="1" />
                        <text x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle" className="fill-gray-500 text-[9px] uppercase tracking-widest" style={{ fontFamily: "sans-serif" }}>{d.label}</text>
                    </g>
                );
            })}
            <polygon points={polygon} fill="rgba(220,20,60,0.15)" stroke="#dc143c" strokeWidth="2" />
            {dataPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill="#dc143c" />)}
        </svg>
    );
}

export default function StyleDNAExperience() {
    const { user, isAuthenticated } = useAuth();
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [loadingQuestions, setLoadingQuestions] = useState(true);
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [computing, setComputing] = useState(false);
    const [result, setResult] = useState<{
        archetype: StyleArchetype;
        scores: Record<string, number>;
        dimensions: StyleDimension[];
        capsule: CatalogPiece[];
        capsuleIds: string[];
    } | null>(null);
    const [authOpen, setAuthOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [shareMsg, setShareMsg] = useState<string | null>(null);

    useEffect(() => {
        fetchStyleQuestions()
            .then((data) => setQuestions(data.questions))
            .finally(() => setLoadingQuestions(false));
    }, []);

    const question = questions[step];
    const isQuiz = step < questions.length;

    const finishQuiz = useCallback(async (finalAnswers: Record<string, number>) => {
        setComputing(true);
        try {
            const data = await computeStyleDna(finalAnswers);
            track(AnalyticsEvents.ONBOARDING_COMPLETED, {
                flow: "style_dna",
                archetype_id: data.archetype.id,
                archetype_name: data.archetype.name,
            });
            setResult({
                archetype: data.archetype,
                scores: data.scores,
                dimensions: data.dimensions,
                capsule: data.capsule,
                capsuleIds: data.capsuleIds,
            });
            setStep(questions.length);
        } finally {
            setComputing(false);
        }
    }, [questions.length]);

    const pickOption = (optionIndex: number) => {
        if (!question) return;
        const next = { ...answers, [question.id]: optionIndex };
        setAnswers(next);
        track(AnalyticsEvents.ONBOARDING_STEP, {
            flow: "style_dna",
            step_index: step,
            step_id: question.id,
            step_total: questions.length,
        });
        if (step + 1 >= questions.length) {
            finishQuiz(next);
        } else {
            setStep(step + 1);
        }
    };

    const saveProfile = async () => {
        if (!user || !result) return;
        setSaving(true);
        try {
            await saveStyleProfile({
                archetype: result.archetype.id,
                archetype_name: result.archetype.name,
                scores: result.scores,
                answers,
                capsule_ids: result.capsuleIds,
            });
            setSaved(true);
            track(AnalyticsEvents.PROFILE_SAVED, { profile_type: "style_dna", archetype_id: result.archetype.id });
        } finally {
            setSaving(false);
        }
    };

    const shareProfile = async () => {
        if (!result) return;
        const text = `My Maison Rouge Style DNA: ${result.archetype.name} — ${result.archetype.tagline}`;
        if (navigator.share) {
            await navigator.share({ title: "Style DNA", text, url: window.location.href });
        } else {
            await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
            setShareMsg("Profile copied to clipboard");
            setTimeout(() => setShareMsg(null), 3000);
        }
        track(AnalyticsEvents.EXPERIENCE_SHARED, { experience: "style_dna", archetype_name: result.archetype.name });
    };

    useEffect(() => {
        if (!user || result) return;
        getStyleProfile().then(({ profile }) => {
            if (!profile) return;
            const p = profile as Record<string, unknown>;
            setAnswers((p.answers as Record<string, number>) ?? {});
            setResult({
                archetype: {
                    id: String(p.archetype),
                    name: String(p.archetype_name),
                    tagline: "",
                    description: "",
                    dominantTags: [],
                    mood: "",
                    curatorNote: "",
                },
                scores: (p.scores as Record<string, number>) ?? {},
                dimensions: [],
                capsule: [],
                capsuleIds: (p.capsule_ids as string[]) ?? [],
            });
            setStep(questions.length || 6);
            setSaved(true);
            if (p.archetype) {
                computeStyleDna((p.answers as Record<string, number>) ?? {}).then((data) => {
                    setResult({
                        archetype: data.archetype,
                        scores: data.scores,
                        dimensions: data.dimensions,
                        capsule: data.capsule,
                        capsuleIds: data.capsuleIds,
                    });
                });
            }
        }).catch(() => {});
    }, [user, result, questions.length]);

    if (loadingQuestions) {
        return (
            <div className="min-h-screen bg-stone-950 text-white flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-gold" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-950 text-white pt-28 sm:pt-36">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
                    <span className="text-gold text-xs tracking-[0.5em] uppercase flex items-center justify-center gap-2">
                        <Sparkles className="w-3 h-3" /> Maison Intelligence · Express API
                    </span>
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-didot italic mt-4 tracking-tight">Style DNA</h1>
                    <p className="text-white/50 font-light mt-4 max-w-lg mx-auto italic">
                        Six questions. One archetype. A capsule wardrobe curated exclusively for your aesthetic genome.
                    </p>
                </motion.div>

                {computing && (
                    <p className="text-center text-gold italic mb-8 flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" /> Analyzing your aesthetic genome…
                    </p>
                )}

                {isQuiz && !computing && (
                    <div className="mb-8">
                        <div className="flex gap-1 max-w-md mx-auto">
                            {questions.map((_, i) => (
                                <div key={i} className={`h-0.5 flex-1 transition-colors duration-500 ${i <= step ? "bg-crimson" : "bg-white/10"}`} />
                            ))}
                        </div>
                        <p className="text-center text-xs text-white/30 mt-3 tracking-widest uppercase">{step + 1} / {questions.length}</p>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {isQuiz && question && !computing && (
                        <motion.div key={question.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5 }} className="max-w-2xl mx-auto">
                            <p className="text-white/40 text-sm italic mb-2">{question.subtitle}</p>
                            <h2 className="text-2xl sm:text-4xl font-didot italic mb-10 leading-tight">{question.prompt}</h2>
                            <div className="space-y-3">
                                {question.options.map((opt, i) => (
                                    <button key={opt.label} type="button" onClick={() => pickOption(i)} className="w-full text-left border border-white/10 px-6 py-5 hover:border-crimson hover:bg-crimson/10 transition-all duration-300 group">
                                        <span className="text-sm sm:text-base font-light tracking-wide group-hover:text-gold transition-colors">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {result && result.archetype.description && (
                        <motion.div key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <p className="text-crimson text-xs tracking-[0.4em] uppercase mb-4">Your Archetype</p>
                                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-didot italic leading-tight mb-3">{result.archetype.name}</h2>
                                    <p className="text-gold italic text-lg mb-6">{result.archetype.tagline}</p>
                                    <p className="text-white/60 font-light leading-relaxed mb-6">{result.archetype.description}</p>
                                    <p className="text-sm text-white/40 border-l-2 border-crimson pl-4 italic">{result.archetype.curatorNote}</p>
                                </div>
                                <div className="bg-white/5 border border-white/10 p-8">
                                    <p className="text-xs uppercase tracking-[0.3em] text-center text-white/40 mb-6">Aesthetic Genome</p>
                                    <RadarChart dimensions={result.dimensions} />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-didot italic mb-8 text-center">Your Curated Capsule</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {result.capsule.map((piece) => (
                                        <div key={piece.id} className="group relative overflow-hidden bg-white/5 border border-white/10">
                                            <div className="aspect-[3/4] overflow-hidden">
                                                <img src={piece.image} alt={piece.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                                            </div>
                                            <div className="p-4">
                                                <p className="text-xs text-white/40 uppercase tracking-widest">{piece.category}</p>
                                                <p className="font-didot italic mt-1">{piece.name}</p>
                                                <p className="text-gold text-sm mt-1">${piece.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 justify-center pt-8 border-t border-white/10">
                                <Link href="/look-studio" className="inline-flex items-center gap-2 bg-crimson px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors">
                                    Build Looks in Studio <ArrowRight className="w-4 h-4" />
                                </Link>
                                <button type="button" onClick={() => { setResult(null); setStep(0); setAnswers({}); setSaved(false); }} className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:border-white transition-colors">
                                    <RotateCcw className="w-4 h-4" /> Retake
                                </button>
                                <button type="button" onClick={shareProfile} className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:border-white transition-colors">
                                    <Share2 className="w-4 h-4" /> Share
                                </button>
                                {isAuthenticated ? (
                                    <button type="button" onClick={saveProfile} disabled={saving || saved} className="inline-flex items-center gap-2 border border-gold text-gold px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors disabled:opacity-60">
                                        <Save className="w-4 h-4" /> {saved ? "Saved" : saving ? "Saving..." : "Save Profile"}
                                    </button>
                                ) : (
                                    <button type="button" onClick={() => setAuthOpen(true)} className="inline-flex items-center gap-2 border border-gold text-gold px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors">
                                        <Save className="w-4 h-4" /> Sign In to Save
                                    </button>
                                )}
                            </div>
                            {shareMsg && <p className="text-center text-sm text-gold">{shareMsg}</p>}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} source="style_dna" />
        </div>
    );
}
