"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Save, Trash2, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import type { CatalogPiece } from "@/lib/catalog";
import type { HarmonyResult, StylistSuggestion } from "@/lib/look-engine";
import {
    fetchCatalog,
    fetchOccasions,
    computeHarmony,
    suggestComplements,
    composeLook,
    saveLook,
} from "@/lib/api/client";
import { useAuth } from "@/components/AuthContext";
import AuthModal from "@/components/AuthModal";
import { AnalyticsEvents, track } from "@/lib/analytics";

export default function LookStudioExperience() {
    const { isAuthenticated } = useAuth();
    const [catalog, setCatalog] = useState<CatalogPiece[]>([]);
    const [occasions, setOccasions] = useState<{ id: string; label: string }[]>([]);
    const [loadingCatalog, setLoadingCatalog] = useState(true);
    const [selected, setSelected] = useState<string[]>([]);
    const [occasion, setOccasion] = useState<string>("gala");
    const [lookName, setLookName] = useState("Untitled Look");
    const [categoryFilter, setCategoryFilter] = useState<string>("all");
    const [authOpen, setAuthOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState<string | null>(null);
    const [harmony, setHarmony] = useState<HarmonyResult>({ score: 0, verdict: "Empty canvas", insight: "Select a hero piece to begin your look." });
    const [suggestions, setSuggestions] = useState<StylistSuggestion[]>([]);

    useEffect(() => {
        Promise.all([fetchCatalog(), fetchOccasions()])
            .then(([cat, occ]) => {
                setCatalog(cat.catalog);
                setOccasions(occ.occasions);
            })
            .finally(() => setLoadingCatalog(false));
    }, []);

    useEffect(() => {
        if (catalog.length === 0) return;
        computeHarmony(selected, occasion).then(setHarmony);
        if (selected.length > 0) {
            suggestComplements(selected, occasion, 3).then((r) => setSuggestions(r.suggestions));
        } else {
            setSuggestions([]);
        }
    }, [selected, occasion, catalog.length]);

    const filteredCatalog = useMemo(() => {
        if (categoryFilter === "all") return catalog;
        return catalog.filter((p) => p.category === categoryFilter);
    }, [categoryFilter, catalog]);

    const getPiece = (id: string) => catalog.find((p) => p.id === id);

    const togglePiece = (id: string) => {
        const piece = getPiece(id);
        setSelected((prev) => {
            const adding = !prev.includes(id);
            const next = adding ? (prev.length < 5 ? [...prev, id] : prev) : prev.filter((x) => x !== id);
            if (piece) {
                track(AnalyticsEvents.LOOK_PIECE_TOGGLED, { item_id: id, action: adding ? "add" : "remove", look_size: next.length });
                if (adding) {
                    track(AnalyticsEvents.SELECT_ITEM, { item_id: piece.id, item_name: piece.name, item_category: piece.category, context: "look_studio" });
                }
            }
            return next;
        });
    };

    const runAutoComplete = async () => {
        const anchor = selected.length ? selected : catalog[0] ? [catalog[0].id] : [];
        const data = await composeLook(anchor, occasion);
        setSelected(data.pieceIds);
        setHarmony(data.harmony);
        track(AnalyticsEvents.LOOK_AI_COMPOSE, { occasion, piece_count: data.pieceIds.length, harmony_score: data.harmony.score });
        setToast("Maison AI composed your look");
        setTimeout(() => setToast(null), 3000);
    };

    const handleSaveLook = async () => {
        if (selected.length === 0) return;
        setSaving(true);
        try {
            await saveLook({ name: lookName, occasion, item_ids: selected, harmony_score: harmony.score });
            setToast("Look saved to your archive");
            track(AnalyticsEvents.LOOK_SAVED, { occasion, piece_count: selected.length, harmony_score: harmony.score, look_name: lookName });
            track(AnalyticsEvents.PROFILE_SAVED, { profile_type: "look", harmony_score: harmony.score });
            setTimeout(() => setToast(null), 3000);
        } finally {
            setSaving(false);
        }
    };

    const categories = ["all", "evening", "tailoring", "outerwear", "rtw", "essentials", "accessories"];

    return (
        <div className="min-h-screen bg-stone-50 text-gray-900 pt-28 sm:pt-36">
            <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 sm:mb-14">
                    <span className="text-crimson text-xs tracking-[0.4em] uppercase flex items-center gap-2">
                        <Sparkles className="w-3 h-3" /> Powered by Maison Intelligence
                    </span>
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-didot italic mt-3 tracking-tight">Look Studio</h1>
                    <p className="text-gray-500 font-light mt-4 max-w-2xl italic">
                        Compose outfits with real-time harmony scoring via our Express API — color theory, category balance, and occasion intelligence.
                    </p>
                </motion.div>

                {loadingCatalog ? (
                    <div className="flex justify-center py-24">
                        <Loader2 className="w-8 h-8 animate-spin text-crimson" />
                    </div>
                ) : (
                <>

                {toast && (
                    <p className="mb-6 text-sm text-crimson bg-red-50 border border-red-100 px-4 py-3 max-w-md">{toast}</p>
                )}

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Canvas */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="bg-black text-white p-6 sm:p-8 min-h-[420px] relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,#dc143c,transparent_50%)]" />
                            <div className="relative z-10">
                                <input
                                    value={lookName}
                                    onChange={(e) => setLookName(e.target.value)}
                                    className="bg-transparent text-2xl sm:text-3xl font-didot italic w-full focus:outline-none border-b border-white/20 pb-2 mb-6"
                                />

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {occasions.map((o) => (
                                        <button
                                            key={o.id}
                                            type="button"
                                            onClick={() => setOccasion(o.id)}
                                            className={`text-[10px] uppercase tracking-widest px-3 py-1.5 border transition-colors ${
                                                occasion === o.id
                                                    ? "border-gold text-gold bg-gold/10"
                                                    : "border-white/20 text-white/50 hover:border-white/40"
                                            }`}
                                        >
                                            {o.label}
                                        </button>
                                    ))}
                                </div>

                                <AnimatePresence mode="popLayout">
                                    {selected.length === 0 ? (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-white/40 italic text-center py-16"
                                        >
                                            Select a hero piece — or let Maison compose for you.
                                        </motion.p>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-3">
                                            {selected.map((id, i) => {
                                                const piece = getPiece(id);
                                                if (!piece) return null;
                                                return (
                                                    <motion.div
                                                        key={id}
                                                        layout
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.9 }}
                                                        className={`relative overflow-hidden group ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
                                                    >
                                                        <img src={piece.image} alt={piece.name} className="absolute inset-0 w-full h-full object-cover" />
                                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                                                        <div className="absolute bottom-0 left-0 right-0 p-3">
                                                            <p className="text-[10px] uppercase tracking-widest text-white/60">{piece.category}</p>
                                                            <p className="font-didot italic text-sm">{piece.name}</p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => togglePiece(id)}
                                                            className="absolute top-2 right-2 p-1.5 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                                                            aria-label="Remove"
                                                        >
                                                            <Trash2 className="w-3 h-3" />
                                                        </button>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Harmony panel */}
                        <div className="bg-white border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-end justify-between mb-4">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Harmony Score</p>
                                    <p className="text-4xl font-didot italic text-crimson">{harmony.score}</p>
                                </div>
                                <span className="text-xs uppercase tracking-widest font-bold border border-gray-200 px-3 py-1">
                                    {harmony.verdict}
                                </span>
                            </div>
                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                                <motion.div
                                    className="h-full bg-linear-to-r from-crimson to-gold"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${harmony.score}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                />
                            </div>
                            <p className="text-sm text-gray-500 italic">{harmony.insight}</p>

                            <div className="flex flex-wrap gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={runAutoComplete}
                                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-crimson transition-colors"
                                >
                                    <Wand2 className="w-3.5 h-3.5" /> AI Compose
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSelected([])}
                                    className="inline-flex items-center gap-2 border border-gray-200 px-5 py-3 text-[10px] uppercase tracking-[0.2em] hover:border-crimson transition-colors"
                                >
                                    Clear
                                </button>
                                {isAuthenticated ? (
                                    <button
                                        type="button"
                                        onClick={handleSaveLook}
                                        disabled={saving || selected.length === 0}
                                        className="inline-flex items-center gap-2 border border-gold text-gold px-5 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors disabled:opacity-50"
                                    >
                                        <Save className="w-3.5 h-3.5" /> {saving ? "Saving..." : "Save Look"}
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setAuthOpen(true)}
                                        className="inline-flex items-center gap-2 border border-gold text-gold px-5 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors"
                                    >
                                        <Save className="w-3.5 h-3.5" /> Sign In to Save
                                    </button>
                                )}
                            </div>
                        </div>

                        {suggestions.length > 0 && selected.length > 0 && (
                            <div className="bg-white border border-gray-200 p-6">
                                <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Stylist Suggests</p>
                                <div className="space-y-3">
                                    {suggestions.map((s) => (
                                        <button
                                            key={s.piece.id}
                                            type="button"
                                            onClick={() => togglePiece(s.piece.id)}
                                            className="w-full flex items-center gap-4 text-left hover:bg-stone-50 p-2 transition-colors"
                                        >
                                            <img src={s.piece.image} alt="" className="w-14 h-14 object-cover shrink-0" />
                                            <div className="min-w-0">
                                                <p className="font-didot italic truncate">{s.piece.name}</p>
                                                <p className="text-xs text-gray-400 italic">{s.reason}</p>
                                            </div>
                                            <span className="text-xs text-crimson ml-auto shrink-0">+ Add</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Catalog */}
                    <div className="lg:col-span-7">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategoryFilter(cat)}
                                    className={`text-[10px] uppercase tracking-widest px-4 py-2 border transition-colors ${
                                        categoryFilter === cat
                                            ? "border-crimson text-crimson bg-crimson/5"
                                            : "border-gray-200 text-gray-400 hover:border-gray-400"
                                    }`}
                                >
                                    {cat === "all" ? "All Pieces" : cat.replace("-", " ")}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                            {filteredCatalog.map((piece) => {
                                const isSelected = selected.includes(piece.id);
                                return (
                                    <button
                                        key={piece.id}
                                        type="button"
                                        onClick={() => togglePiece(piece.id)}
                                        className={`text-left group relative overflow-hidden border transition-all ${
                                            isSelected ? "border-crimson ring-2 ring-crimson/30" : "border-gray-200 hover:border-gray-400"
                                        }`}
                                    >
                                        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                                            <img
                                                src={piece.image}
                                                alt={piece.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                            />
                                        </div>
                                        <div className="p-3 bg-white">
                                            <p className="text-[10px] uppercase tracking-widest text-gray-400">{piece.category}</p>
                                            <p className="font-didot italic text-sm mt-0.5 truncate">{piece.name}</p>
                                            <p className="text-xs text-gray-500 mt-1">${piece.price.toLocaleString()}</p>
                                        </div>
                                        {isSelected && (
                                            <span className="absolute top-2 right-2 bg-crimson text-white text-[10px] px-2 py-0.5 uppercase tracking-widest">
                                                Selected
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center border-t border-gray-200 pt-12">
                    <p className="text-gray-400 italic mb-6">Discover the aesthetic behind your instincts</p>
                    <Link
                        href="/style-dna"
                        className="inline-flex items-center gap-2 text-crimson uppercase text-xs tracking-[0.3em] font-bold hover:text-black transition-colors"
                    >
                        Take the Style DNA Quiz <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
                </>
                )}
            </div>
            <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} source="look_studio" />
        </div>
    );
}
