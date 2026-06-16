"use client";

import { img, PHOTOS } from "@/lib/images";

const Values = () => {
    const values = [
        { title: "Craftsmanship", desc: "Every garment is meticulously crafted by master artisans in our atelier.", photo: PHOTOS.valueCraft },
        { title: "Sustainability", desc: "We source only the finest ethical materials, ensuring beauty with responsibility.", photo: PHOTOS.valueSustain },
        { title: "Exclusivity", desc: "Limited productions ensure each piece remains unique and coveted.", photo: PHOTOS.valueExclusive },
    ];

    return (
        <section className="py-20 sm:py-28 lg:py-32 bg-white">
            <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-16 lg:gap-20">
                    {values.map((value) => (
                        <div key={value.photo} className="text-center">
                            <div className="relative aspect-[4/3] overflow-hidden mb-6 sm:mb-8 max-w-xs mx-auto">
                                <img src={img(value.photo, 600, 450)} alt={value.title} className="absolute inset-0 h-full w-full object-cover" />
                            </div>
                            <div className="w-16 h-px bg-gold mx-auto mb-6 sm:mb-8"></div>
                            <h3 className="text-xl sm:text-2xl font-light text-black tracking-wide mb-4 sm:mb-6">{value.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-light text-sm sm:text-base">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Values;
