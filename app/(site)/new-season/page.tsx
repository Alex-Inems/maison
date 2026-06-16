"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

export default function NewSeasonPage() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const products = [
        { id: 1, name: "Silk Drape Gown", price: "4,200", image: img(PHOTOS.newSeasonProduct1, 800), category: "Evening" },
        { id: 2, name: "Sculpted Wool Coat", price: "3,850", image: img(PHOTOS.newSeasonProduct2, 800), category: "Outerwear" },
        { id: 3, name: "Crimson Velvet Suit", price: "5,400", image: img(PHOTOS.newSeasonProduct3, 800), category: "Tailoring" },
        { id: 4, name: "Organza Pleat Skirt", price: "2,100", image: img(PHOTOS.newSeasonProduct4, 800), category: "Ready-to-Wear" },
        { id: 5, name: "Midnight Clutch", price: "1,250", image: img(PHOTOS.newSeasonProduct5, 800), category: "Accessories" },
        { id: 6, name: "Satin Wrap Top", price: "980", image: img(PHOTOS.newSeasonProduct6, 800), category: "Essentials" },
    ];

    return (
        <div ref={containerRef} className="bg-white min-h-screen text-gray-900 font-sans selection:bg-crimson selection:text-white">
            {/* 1. Immersive Hero */}
            <section className="relative h-screen overflow-hidden bg-black">
                <motion.div
                    style={{ scale: heroScale, opacity: heroOpacity }}
                    className="absolute inset-0"
                >
                    <img
                        src={img(PHOTOS.newSeasonHero, 2000)}
                        alt="New Season Campaign"
                        className="absolute left-1/2 top-1/2 min-h-full min-w-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover object-[center_30%] sm:object-center opacity-60"
                    />
                </motion.div>

                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />

                <div className="relative h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className="text-gold text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-[0.6em] uppercase mb-4 sm:mb-8 block font-medium">L&apos;Automne / Hiver 2026</span>
                        <h1 className="text-white text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-didot italic leading-[0.95] sm:leading-none mb-6 sm:mb-12 tracking-tight">
                            The Red <br />
                            <span className="text-crimson not-italic">Renaissance</span>
                        </h1>
                        <p className="text-white/60 text-sm sm:text-base lg:text-lg max-w-xl mx-auto font-light leading-relaxed mb-8 sm:mb-12 tracking-wide px-2">
                            A bold return to opulence. Discover a collection that redefines luxury through the lens of modern artistry and classic French savoir-faire.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                            <button className="bg-white text-black px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-crimson hover:text-white transition-all duration-500 group">
                                Explore Collection <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="text-white flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                    <Play className="w-4 h-4 fill-current" />
                                </div>
                                <span className="text-xs uppercase tracking-[0.2em] font-medium">Watch Film</span>
                            </button>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                    <span className="text-white/40 text-[10px] uppercase tracking-[0.4em]">Scroll</span>
                    <div className="w-px h-12 bg-linear-to-b from-white/40 to-transparent" />
                </div>
            </section>

            {/* 2. The Manifesto */}
            <section className="py-40 px-8 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                >
                    <h2 className="text-crimson font-didot italic text-4xl md:text-6xl mb-12">&ldquo;We don&apos;t design clothes. <br className="hidden md:block" /> We design presence.&rdquo;</h2>
                    <div className="w-24 h-px bg-gold mx-auto mb-12" />
                    <p className="text-xl text-gray-500 font-light leading-relaxed max-w-3xl mx-auto italic">
                        This season is a tribute to the unapologetic. We&apos;ve stripped away the noise to focus on silhouette, texture, and the raw emotion of crimson.
                    </p>
                </motion.div>
            </section>

            {/* 3. Staggered Product Grid */}
            <section className="py-24 px-8 max-w-[1800px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
                    {products.map((product, i) => (
                        <motion.div 
                            key={product.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i % 3 * 0.2 }}
                            className={`group cursor-pointer ${i % 2 === 1 ? "md:mt-24" : ""}`}
                        >
                            <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-stone-50">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700" />
                                
                                <div className="absolute top-6 left-6 z-10">
                                    <span className="bg-white/90 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest font-bold">
                                        {product.category}
                                    </span>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-linear-to-t from-black/80 to-transparent">
                                    <button className="w-full bg-white text-black py-4 text-xs uppercase tracking-widest font-bold hover:bg-crimson hover:text-white transition-colors">
                                        Select Size
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-start border-b border-gray-100 pb-6">
                                <div>
                                    <h3 className="text-2xl font-didot italic text-gray-900 group-hover:text-crimson transition-colors">{product.name}</h3>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">Signature Item</p>
                                </div>
                                <span className="text-lg font-light text-gray-900">${product.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 4. Large Image/Text Split */}
            <section className="py-40 bg-stone-50 overflow-hidden">
                <div className="max-w-[1800px] mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
                    <motion.div 
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <img
                            src={img(PHOTOS.newSeasonEditorial, 1200)}
                            alt="Editorial"
                            className="w-full h-[400px] sm:h-[600px] lg:h-[800px] object-cover shadow-2xl"
                        />
                        <div className="absolute -bottom-12 -right-12 bg-crimson p-12 text-white max-w-sm hidden xl:block">
                            <h3 className="text-3xl font-didot italic mb-4">The Texture of Power</h3>
                            <p className="font-light text-white/80 leading-relaxed italic">
                                &ldquo;This collection is about reclaiming space. We used heavy silks and sculpted wool to create silhouettes that command attention.&rdquo;
                            </p>
                        </div>
                    </motion.div>
                    
                    <div className="space-y-12">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold mb-6 block">The Atelier</span>
                            <h2 className="text-6xl md:text-7xl font-didot italic text-gray-900 mb-8 leading-tight">
                                Where dreams <br /> are hand-stitched.
                            </h2>
                            <p className="text-gray-600 text-xl font-light leading-loose italic max-w-2xl">
                                Each piece in the Renaissance collection undergoes over 200 hours of craftsmanship. From the initial sketch to the final gold-thread finish, we honor the legacy of couture.
                            </p>
                        </motion.div>
                        
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="text-4xl font-didot text-crimson italic">200+</div>
                                <p className="text-xs uppercase tracking-widest text-gray-400">Hours per piece</p>
                            </div>
                            <div className="space-y-4">
                                <div className="text-4xl font-didot text-crimson italic">100%</div>
                                <p className="text-xs uppercase tracking-widest text-gray-400">Ethical Sourcing</p>
                            </div>
                        </div>

                        <button className="text-black border-b-2 border-black pb-2 text-sm uppercase tracking-widest font-bold hover:text-crimson hover:border-crimson transition-all duration-300">
                            Discover the Atelier
                        </button>
                    </div>
                </div>
            </section>

            {/* 5. Full Width Visual */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <img
                    src={img(PHOTOS.newSeasonBanner, 2000)}
                    alt="Atmospheric"
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-20"
                />
                <div className="relative text-center">
                    <h2 className="text-8xl md:text-[15rem] font-didot text-stone-100 italic leading-none select-none">Maison Rouge</h2>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Link href="/collections" className="bg-crimson text-white px-16 py-6 text-xs uppercase tracking-[0.4em] font-bold hover:bg-black transition-colors shadow-2xl">
                            The Full Lookbook
                        </Link>
                    </div>
                </div>
            </section>

            {/* 6. Refined Footer Nav */}
            <section className="py-32 bg-white text-center border-t border-gray-100">
                <h3 className="text-sm tracking-[0.6em] uppercase text-gray-400 mb-12">Continue Your Journey</h3>
                <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 font-didot italic text-3xl md:text-5xl">
                    <Link href="/collections" className="hover:text-crimson transition-colors group">
                        Collections <ChevronRight className="inline-block w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                    </Link>
                    <Link href="/editorial" className="hover:text-crimson transition-colors group">
                        Stories <ChevronRight className="inline-block w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                    </Link>
                    <Link href="/" className="hover:text-crimson transition-colors group">
                        Main <ChevronRight className="inline-block w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
