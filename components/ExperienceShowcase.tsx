"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { AnalyticsEvents, track } from "@/lib/analytics";

export default function ExperienceShowcase() {
    return (
        <section className="py-20 sm:py-28 lg:py-32 bg-black text-white overflow-hidden relative">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,#dc143c,transparent_55%)]" />
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_bottom_left,#c5a572,transparent_50%)]" />

            <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14 sm:mb-20">
                    <span className="text-gold text-xs tracking-[0.5em] uppercase inline-flex items-center gap-2">
                        <Sparkles className="w-3 h-3" /> Exclusive to Maison Rouge
                    </span>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-didot italic mt-4 tracking-tight">
                        Two experiences. One obsession.
                    </h2>
                    <p className="text-white/50 font-light mt-4 max-w-xl mx-auto italic">
                        Technology meets intuition — crafted for clients who expect more than a catalog.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    <Link
                        href="/style-dna"
                        onClick={() => track(AnalyticsEvents.CTA_CLICK, {
                            cta_name: "style_dna",
                            cta_location: "experience_showcase",
                            destination_path: "/style-dna",
                        })}
                        className="group relative border border-white/10 p-8 sm:p-12 hover:border-crimson/50 transition-all duration-500 bg-white/5 backdrop-blur-sm"
                    >
                        <span className="text-[10px] uppercase tracking-[0.4em] text-crimson">01 — Profiler</span>
                        <h3 className="text-3xl sm:text-4xl font-didot italic mt-4 mb-4 group-hover:text-gold transition-colors">
                            Style DNA
                        </h3>
                        <p className="text-white/50 font-light leading-relaxed mb-8 text-sm sm:text-base">
                            Six immersive questions reveal your fashion archetype, aesthetic genome radar, and a curator-built capsule wardrobe — saved to your private profile.
                        </p>
                        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold group-hover:gap-4 transition-all">
                            Discover your archetype <ArrowRight className="w-4 h-4" />
                        </span>
                    </Link>

                    <Link
                        href="/look-studio"
                        onClick={() => track(AnalyticsEvents.CTA_CLICK, {
                            cta_name: "look_studio",
                            cta_location: "experience_showcase",
                            destination_path: "/look-studio",
                        })}
                        className="group relative border border-white/10 p-8 sm:p-12 hover:border-gold/50 transition-all duration-500 bg-white/5 backdrop-blur-sm"
                    >
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gold">02 — Composer</span>
                        <h3 className="text-3xl sm:text-4xl font-didot italic mt-4 mb-4 group-hover:text-crimson transition-colors">
                            Look Studio
                        </h3>
                        <p className="text-white/50 font-light leading-relaxed mb-8 text-sm sm:text-base">
                            Build looks piece by piece with real-time harmony scoring, AI outfit composition, and stylist suggestions powered by color theory and occasion intelligence.
                        </p>
                        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-crimson group-hover:gap-4 transition-all">
                            Open the studio <ArrowRight className="w-4 h-4" />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
