"use client";

import { Star } from "lucide-react";
import { img, PHOTOS } from "@/lib/images";

const Testimonial = () => (
    <section className="py-20 sm:py-28 lg:py-32 bg-linear-to-br from-amber-50 via-red-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8 sm:mb-12">
                <img
                    src={img(PHOTOS.testimonialPortrait, 200, 200)}
                    alt="Isabella Laurent"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover mx-auto mb-6 border-2 border-gold/30"
                />
                <div className="flex justify-center gap-1 mb-6 sm:mb-8">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                </div>
            </div>

            <p className="text-xl sm:text-2xl md:text-3xl text-gray-900 font-light leading-relaxed mb-8 sm:mb-12 italic">
                &quot;Maison Rouge represents the pinnacle of modern luxury. Each piece is a masterwork that transcends fashion to become art.&quot;
            </p>

            <div>
                <p className="text-crimson text-sm tracking-[0.3em] uppercase mb-2">Isabella Laurent</p>
                <p className="text-gray-600 text-sm tracking-wider">Vogue Paris, Editor-in-Chief</p>
            </div>
        </div>
    </section>
);

export default Testimonial;
