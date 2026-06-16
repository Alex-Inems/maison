"use client";

import { Sparkles } from "lucide-react";

const Philosophy = () => (
  <section className="py-20 sm:py-28 lg:py-40 bg-white">
    <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <Sparkles className="w-8 h-8 mx-auto text-crimson mb-8" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight mb-6 sm:mb-8">
            Crafted Excellence
          </h2>
          <div className="w-24 h-px bg-gold mx-auto"></div>
        </div>

        <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
          Every piece tells a story of meticulous craftsmanship, where tradition meets contemporary vision. Our atelier creates timeless designs that transcend seasons.
        </p>

        <p className="text-lg text-gray-500 leading-relaxed font-light">
          From the finest fabrics to the smallest detail, we pursue perfection in every stitch.
        </p>
      </div>
    </div>
  </section>
);

export default Philosophy;
