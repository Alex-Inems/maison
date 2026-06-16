"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

const Campaign = () => {
    return (
        <section className="relative min-h-[auto] md:min-h-[80vh] lg:min-h-[90vh] py-16 md:py-0 bg-stone-50 overflow-hidden flex items-center">
            <div className="absolute inset-0 flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-full relative">
                    <img
                        src={img(PHOTOS.campaignWhite, 1200)}
                        alt="Campaign Main"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-stone-50/10" />
                </div>
                <div className="hidden md:block w-full md:w-1/2 h-full bg-stone-50" />
            </div>

            <div className="relative w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
                    <div className="hidden md:block" />

                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white p-6 sm:p-10 md:p-12 lg:p-24 shadow-2xl relative"
                    >
                        <div className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 w-16 h-16 sm:w-24 sm:h-24 bg-crimson hidden lg:block" />

                        <span className="text-gray-400 text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 block font-medium">Limited Release</span>
                        <h2 className="text-gray-900 text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-didot italic leading-[0.9] mb-8 sm:mb-12 tracking-tighter">
                            The White <br />
                            <span className="text-crimson not-italic">Edition</span>
                        </h2>
                        <p className="text-gray-500 text-base sm:text-lg lg:text-xl font-light leading-relaxed mb-8 sm:mb-12 italic border-l-2 border-gray-100 pl-4 sm:pl-8">
                            A curated capsule focusing on purity of form and monochromatic textures. Exclusively available to Maison members.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start">
                            <button className="w-full sm:w-auto bg-black text-white px-8 sm:px-12 py-4 sm:py-6 text-xs uppercase tracking-[0.3em] font-bold hover:bg-crimson transition-all duration-500 flex items-center justify-center gap-4 group shadow-xl">
                                Join Private Sale <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </button>
                            <button className="w-full sm:w-auto text-gray-400 hover:text-black transition-colors py-4 sm:py-6 text-xs uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-2">
                                Request Invite
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-0 right-0 p-12 opacity-5 select-none hidden lg:block">
                <span className="text-[20rem] font-didot italic text-black leading-none">Rouge</span>
            </div>
        </section>
    );
};

export default Campaign;
