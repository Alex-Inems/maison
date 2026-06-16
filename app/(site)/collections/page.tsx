"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

export default function CollectionsPage() {
    const collections = [
        {
            id: "haute-couture",
            title: "Haute Couture",
            year: "Spring 2026",
            image: img(PHOTOS.collectionHaute, 1200),
            description: "The pinnacle of craftsmanship. One-of-a-kind masterpieces hand-sewn in our Paris atelier.",
            count: 24
        },
        {
            id: "ready-to-wear",
            title: "Ready-to-Wear",
            year: "Autumn/Winter 2026",
            image: img(PHOTOS.collectionRtw, 1200),
            description: "Timeless elegance for the modern woman. Sophisticated silhouettes for every occasion.",
            count: 56
        },
        {
            id: "accessories",
            title: "Accessories",
            year: "Permanent Collection",
            image: img(PHOTOS.collectionAcc, 1200),
            description: "The finishing touch. Sculptural bags, fine jewelry, and artisanal leather goods.",
            count: 32
        }
    ];

    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans selection:bg-crimson selection:text-white">
            {/* Header / Filter Bar */}
            <section className="pt-28 sm:pt-36 lg:pt-40 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-xl z-40">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8">
                    <div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-didot italic tracking-tight mb-2 sm:mb-4">The Collections</h1>
                        <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Curating the Future of Elegance</p>
                    </div>
                    <div className="flex items-center gap-8 w-full md:w-auto">
                        <div className="flex-1 md:flex-none relative">
                            <input 
                                type="text" 
                                placeholder="Search Collections..." 
                                className="w-full md:w-64 border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-crimson transition-colors bg-transparent placeholder-gray-300"
                            />
                            <Search className="absolute right-0 top-2 w-4 h-4 text-gray-300" />
                        </div>
                        <button className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold border border-gray-100 px-6 py-3 hover:bg-black hover:text-white transition-all">
                            <SlidersHorizontal className="w-4 h-4" /> Filter
                        </button>
                    </div>
                </div>
            </section>

            {/* Collections List */}
            <section className="py-24 px-8 max-w-[1800px] mx-auto">
                <div className="space-y-48">
                    {collections.map((collection, i) => (
                        <motion.div 
                            key={collection.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className={`flex flex-col ${i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-16 lg:gap-32 items-center`}
                        >
                            {/* Image Container */}
                            <div className="w-full lg:w-3/5 group cursor-pointer overflow-hidden">
                                <div className="relative aspect-[16/9] overflow-hidden">
                                    <img 
                                        src={collection.image} 
                                        alt={collection.title} 
                                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-700" />
                                    
                                    {/* Overlay Info */}
                                    <div className="absolute top-8 left-8 flex gap-4">
                                        <span className="bg-white/90 backdrop-blur-md px-6 py-2 text-[10px] uppercase tracking-[0.3em] font-bold">
                                            {collection.year}
                                        </span>
                                        <span className="bg-crimson text-white px-6 py-2 text-[10px] uppercase tracking-[0.3em] font-bold shadow-xl">
                                            {collection.count} Pieces
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Container */}
                            <div className="w-full lg:w-2/5 space-y-8">
                                <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold">Archive 00{i + 1}</span>
                                <h2 className="text-5xl md:text-7xl font-didot italic leading-tight">{collection.title}</h2>
                                <p className="text-gray-500 text-xl font-light leading-loose italic">
                                    &ldquo;{collection.description}&rdquo;
                                </p>
                                <div className="pt-8">
                                    <Link 
                                        href="/collections"
                                        className="inline-flex items-center gap-6 group"
                                    >
                                        <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-crimson group-hover:border-crimson group-hover:text-white transition-all duration-500">
                                            <ArrowUpRight className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm uppercase tracking-[0.3em] font-bold border-b border-transparent group-hover:border-crimson group-hover:text-crimson transition-all duration-500">
                                            Explore the Full Line
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Quote / Mid-page Section */}
            <section className="py-40 bg-stone-50 overflow-hidden relative">
                <div className="absolute top-0 left-0 text-[20rem] font-didot italic text-black/5 select-none -translate-x-20 -translate-y-20">Artistry</div>
                <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-didot italic text-gray-900 leading-tight mb-12">
                        &ldquo;The collection is a conversation between the fabric and the soul. We listen to what the silk wants to become.&rdquo;
                    </h2>
                    <div className="w-24 h-px bg-crimson mx-auto mb-12" />
                    <p className="text-xs uppercase tracking-[0.4em] text-gray-400">— Creative Director, Maison Rouge</p>
                </div>
            </section>

            {/* Archive Search */}
            <section className="py-32 px-8 max-w-[1200px] mx-auto text-center">
                <h3 className="text-xs uppercase tracking-[0.6em] text-gray-400 mb-12">Historical Archives</h3>
                <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
                    {[
                        { year: 2025, photo: PHOTOS.archive2025 },
                        { year: 2024, photo: PHOTOS.archive2024 },
                        { year: 2023, photo: PHOTOS.archive2023 },
                    ].map(({ year, photo }) => (
                        <div key={year} className="group cursor-pointer border border-gray-50 hover:border-crimson/20 hover:bg-red-50/30 transition-all duration-500 overflow-hidden">
                            <div className="aspect-[4/3] overflow-hidden">
                                <img src={img(photo, 600, 450)} alt={`Archive ${year}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                            </div>
                            <div className="p-8 sm:p-12 text-center">
                            <span className="text-4xl font-didot italic text-gray-300 group-hover:text-crimson transition-colors">{year}</span>
                            <h4 className="text-sm uppercase tracking-widest mt-6 font-bold">Fall / Winter</h4>
                            <p className="text-xs text-gray-400 mt-2">View Retrospective</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Subscription CTA */}
            <section className="py-32 bg-black text-white px-8 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-4xl font-didot italic mb-8">Join the Inner Circle</h2>
                    <p className="text-gray-400 font-light mb-12 italic">
                        Early access to new collections, invitation-only events, and seasonal lookbooks delivered to your door.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 border-b border-white/20 pb-2">
                        <input 
                            type="email" 
                            placeholder="EMAIL ADDRESS" 
                            className="bg-transparent flex-1 text-center md:text-left outline-none font-sans uppercase tracking-widest text-xs py-4"
                        />
                        <button className="text-xs uppercase tracking-[0.3em] font-bold text-gold hover:text-white transition-colors py-4">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
