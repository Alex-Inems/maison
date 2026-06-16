"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Heart, Share2 } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

export default function EditorialPage() {
    const stories = [
        {
            id: 1,
            title: "The Return of Opulence",
            category: "Fashion Story",
            image: img(PHOTOS.editorialPageStory1, 1200),
            date: "May 12, 2026",
            author: "Elena Rossi",
            excerpt: "How the post-minimalist era is embracing heavy fabrics, intricate embroidery, and a return to maximalist glam."
        },
        {
            id: 2,
            title: "Behind the Seams: The Crimson Silk",
            category: "Atelier",
            image: img(PHOTOS.editorialPageStory2, 1200),
            date: "May 08, 2026",
            author: "Jean-Pierre Lebrun",
            excerpt: "A look into the 400-hour process of creating our signature Renaissance gown."
        },
        {
            id: 3,
            title: "The Modern Muse",
            category: "Interview",
            image: img(PHOTOS.editorialPageStory3, 1200),
            date: "April 28, 2026",
            author: "Sarah Jenkins",
            excerpt: "Talking to Isabella Laurent about the intersection of digital identity and physical luxury."
        }
    ];

    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans selection:bg-crimson selection:text-white">
            {/* 1. Hero Feature */}
            <section className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-[1800px] mx-auto">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-5 space-y-6 sm:space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1 }}
                        >
                            <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold">Feature Story</span>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-didot italic leading-[0.9] tracking-tighter mt-3 sm:mt-4">
                                L&apos;Esprit <br />
                                <span className="not-italic">Noir</span>
                            </h1>
                            <p className="text-xl text-gray-500 font-light leading-relaxed italic mt-8 max-w-lg">
                                Exploration of the color black in the modern wardrobe, and why it remains the ultimate expression of power and mystery.
                            </p>
                            <div className="pt-8 sm:pt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
                                <button className="bg-black text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-crimson transition-all duration-500">
                                    Read Feature
                                </button>
                                <div className="flex gap-4">
                                    <button className="p-3 border border-gray-100 rounded-full hover:bg-gray-50 transition-colors">
                                        <Heart className="w-4 h-4" />
                                    </button>
                                    <button className="p-3 border border-gray-100 rounded-full hover:bg-gray-50 transition-colors">
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.5 }}
                            className="relative aspect-[4/5] lg:aspect-[16/10] overflow-hidden"
                        >
                            <img 
                                src={img(PHOTOS.editorialPageFeature, 1600)} 
                                alt="Feature Story" 
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. Story Grid */}
            <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-[1800px] mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-8 mb-10 sm:mb-16 border-b border-gray-100 pb-6 sm:pb-8">
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-didot italic">Latest Stories</h2>
                    <div className="flex flex-wrap gap-4 sm:gap-8 text-xs uppercase tracking-widest font-bold">
                        <button className="text-crimson border-b-2 border-crimson pb-2">All</button>
                        <button className="text-gray-400 hover:text-black transition-colors">Atelier</button>
                        <button className="text-gray-400 hover:text-black transition-colors">Fashion</button>
                        <button className="text-gray-400 hover:text-black transition-colors">Culture</button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
                    {stories.map((story, i) => (
                        <motion.article 
                            key={story.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.2 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-stone-50">
                                <img 
                                    src={story.image} 
                                    alt={story.title} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className="bg-white/90 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest font-bold">
                                        {story.category}
                                    </span>
                                </div>
                                <button className="absolute bottom-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Bookmark className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                                    <span>{story.date}</span>
                                    <span className="w-1 h-1 bg-crimson rounded-full" />
                                    <span>By {story.author}</span>
                                </div>
                                <h3 className="text-3xl font-didot italic leading-tight group-hover:text-crimson transition-colors">
                                    {story.title}
                                </h3>
                                <p className="text-gray-500 font-light leading-relaxed italic line-clamp-3">
                                    &ldquo;{story.excerpt}&rdquo;
                                </p>
                                <button className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold group-hover:text-crimson transition-colors pt-4">
                                    Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* 3. The Atelier Section */}
            <section className="py-40 bg-black text-white overflow-hidden">
                <div className="max-w-[1800px] mx-auto px-8">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold mb-8 block">Exclusive Content</span>
                            <h2 className="text-6xl md:text-8xl font-didot italic leading-none mb-12">
                                Inside the <br /> Atelier
                            </h2>
                            <p className="text-white/60 text-xl font-light leading-loose italic max-w-xl mb-12">
                                Gain access to private films and interviews with our master artisans. Experience the meticulous detail that goes into every single garment.
                            </p>
                            <button className="bg-white text-black px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all duration-500">
                                Join the Maison
                            </button>
                        </div>
                        <div className="order-1 lg:order-2 relative">
                            <motion.div
                                initial={{ scale: 1.1, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 1.5 }}
                                className="relative aspect-video"
                            >
                                <img 
                                    src={img(PHOTOS.editorialPageAtelier, 1600)} 
                                    alt="Atelier" 
                                    className="w-full h-full object-cover opacity-80"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer group">
                                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-current border-b-[10px] border-b-transparent ml-2" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Newsletter */}
            <section className="relative py-32 px-8 text-center bg-stone-50 overflow-hidden">
                <img
                    src={img(PHOTOS.editorialPageHero, 1600)}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 w-full h-full object-cover opacity-10"
                />
                <div className="max-w-3xl mx-auto relative z-10">
                    <h2 className="text-4xl font-didot italic mb-8">The Weekly Muse</h2>
                    <p className="text-gray-500 font-light mb-12 italic">
                        Curated stories, style insights, and cultural observations from the Maison Rouge editorial team.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 border-b border-gray-900 pb-2">
                        <input 
                            type="email" 
                            placeholder="EMAIL ADDRESS" 
                            className="bg-transparent flex-1 text-center md:text-left outline-none font-sans uppercase tracking-widest text-xs py-4"
                        />
                        <button className="text-xs uppercase tracking-[0.3em] font-bold text-crimson hover:text-black transition-colors py-4">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
