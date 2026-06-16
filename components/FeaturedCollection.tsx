"use client";

import { useEffect, useState } from "react";
import { fetchHomepageContent } from "@/lib/api/client";

const FeaturedCollection = () => {
    const [items, setItems] = useState<{ image: string; title: string; category: string; price: string }[]>([]);

    useEffect(() => {
        fetchHomepageContent().then((data) => setItems(data.featured));
    }, []);

    return (
        <section id="collections" className="py-16 sm:py-24 lg:py-32 bg-linear-to-br from-red-50 via-white to-amber-50">
            <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16 lg:mb-24">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight mb-4 sm:mb-6">
                        Signature Collection
                    </h2>
                    <div className="w-24 h-px bg-crimson mx-auto"></div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
                    {items.map((item, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="relative aspect-3/4 overflow-hidden mb-8 bg-white">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/10 transition-all duration-700"></div>

                                <button className="absolute bottom-8 left-8 right-8 border-2 border-white text-white py-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 backdrop-blur-sm hover:bg-white hover:text-crimson">
                                    <span className="text-sm tracking-[0.2em] uppercase">View Details</span>
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-xs text-crimson tracking-[0.3em] uppercase mb-3">{item.category}</p>
                                <h3 className="text-xl text-gray-900 font-light tracking-wide mb-3">{item.title}</h3>
                                <p className="text-gray-600 text-sm tracking-wider">${item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollection;
