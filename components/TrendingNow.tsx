"use client";

import { useEffect, useState } from "react";
import { fetchHomepageContent } from "@/lib/api/client";

export default function TrendingNow() {
    const [trending, setTrending] = useState<{ image: string; name: string; category: string; price: string; badge: boolean }[]>([]);

    useEffect(() => {
        fetchHomepageContent().then((data) => setTrending(data.trending));
    }, []);

    return (
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
            <div className="text-center mb-10 sm:mb-16">
                <span className="text-gray-400 font-sans text-xs tracking-[0.2em] uppercase mb-2 block">Curated Selection</span>
                <h2 className="text-3xl sm:text-4xl font-didot italic text-gray-900">Trending Now</h2>
            </div>

            <div className="max-w-[1800px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {trending.map((item) => (
                    <div key={item.name} className="group cursor-pointer">
                        <div className="relative aspect-[3/4] bg-gray-100 mb-3 sm:mb-4 overflow-hidden">
                            <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out" />
                            {item.badge && <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-crimson text-white text-[10px] uppercase font-bold px-2 py-1 tracking-widest z-10">Bestseller</span>}
                        </div>
                        <div className="flex justify-between items-baseline px-1 sm:px-2 gap-2">
                            <div className="min-w-0">
                                <h3 className="text-sm sm:text-lg font-didot text-gray-900 truncate">{item.name}</h3>
                                <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-1">{item.category}</p>
                            </div>
                            <span className="text-xs sm:text-sm font-sans text-gray-900 shrink-0">${item.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
