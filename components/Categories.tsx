import { img, PHOTOS } from "@/lib/images";

const CATEGORIES = [
    { name: "Women", photo: PHOTOS.categoryWomen },
    { name: "Men", photo: PHOTOS.categoryMen },
    { name: "Accessories", photo: PHOTOS.categoryAccessories },
];

export default function Categories() {
    return (
        <section className="py-16 sm:py-20 lg:py-24 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-4 md:gap-0 md:divide-x divide-white/10">
                {CATEGORIES.map((cat) => (
                    <div key={cat.name} className="relative group cursor-pointer overflow-hidden min-h-[280px] sm:min-h-[320px]">
                        <img
                            src={img(cat.photo, 800, 1000)}
                            alt={cat.name}
                            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="relative z-10 py-12 md:py-16 px-8 sm:px-12 text-center h-full flex flex-col items-center justify-end">
                            <h3 className="text-2xl sm:text-3xl font-didot italic mb-4">{cat.name}</h3>
                            <ul className="space-y-2 mb-6 hidden group-hover:block transition-all duration-500 text-sm text-gray-300">
                                <li>New Arrivals</li>
                                <li>Clothing</li>
                                <li>Shoes</li>
                            </ul>
                            <span className="text-xs font-sans tracking-[0.2em] uppercase text-white/70 group-hover:text-crimson transition">Shop {cat.name}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
