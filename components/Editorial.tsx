"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

const Editorial = () => {
    const stories = [
        {
            title: "The Architecture of Silk",
            description: "An exploration of structure and fluidity in our latest couture pieces.",
            image: img(PHOTOS.journalArchitecture, 1200),
            number: "01",
        },
        {
            title: "Morning in Marais",
            description: "Chasing the early light through the historic streets of Paris with our Ready-to-Wear line.",
            image: img(PHOTOS.journalMarais, 1200),
            number: "02",
        },
        {
            title: "Craftsmanship & Legacy",
            description: "Meet the artisans who have spent decades perfecting the art of French tailoring.",
            image: img(PHOTOS.journalCraft, 1200),
            number: "03",
        },
    ];

    return (
        <section id="editorial" className="py-20 sm:py-32 lg:py-60 bg-stone-50 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 sm:mb-24 lg:mb-40 max-w-3xl">
                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-didot italic text-gray-900 leading-[0.85] sm:leading-[0.8] mb-8 sm:mb-12 tracking-tighter">
                        The <br /> Journal
                    </h2>
                    <p className="text-gray-500 text-xl font-light leading-relaxed italic border-l-2 border-crimson pl-8">
                        Documenting the intersection of high fashion, <br /> art, and the spirit of the Maison.
                    </p>
                </div>

                <div className="space-y-20 sm:space-y-32 lg:space-y-60">
                    {stories.map((story, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-10 sm:gap-16 lg:gap-24 items-center`}
                        >
                            <div className="w-full md:w-1/2 relative group overflow-hidden shadow-2xl">
                                <img
                                    src={story.image}
                                    alt={story.title}
                                    className="w-full aspect-[4/5] object-cover transition-transform duration-[3s] group-hover:scale-105"
                                />
                                <div className="absolute top-8 left-8 text-white/50 text-4xl font-didot italic">{story.number}</div>
                            </div>

                            <div className="w-full md:w-1/2 space-y-10">
                                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-didot italic text-gray-900 leading-tight">
                                    {story.title}
                                </h3>
                                <p className="text-gray-500 text-xl font-light leading-loose max-w-md italic">
                                    {story.description}
                                </p>
                                <button className="flex items-center gap-6 group">
                                    <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-crimson group-hover:border-crimson group-hover:text-white transition-all duration-700">
                                        <Plus className="w-6 h-6 transform group-hover:rotate-90 transition-transform duration-500" />
                                    </div>
                                    <span className="text-sm uppercase tracking-[0.4em] font-bold border-b border-transparent group-hover:border-crimson transition-colors">Read Article</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 sm:mt-32 lg:mt-60 text-center">
                    <button className="bg-black text-white px-10 sm:px-16 lg:px-20 py-4 sm:py-5 lg:py-6 text-xs uppercase tracking-[0.3em] sm:tracking-[0.6em] font-bold hover:bg-crimson transition-colors duration-500 shadow-xl">
                        View Entire Archive
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Editorial;
