import { img, INSTAGRAM_PHOTOS } from "@/lib/images";

export default function InstagramFeed() {
    return (
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 sm:mb-12 max-w-[1800px] mx-auto">
                <h2 className="text-xl sm:text-2xl font-didot italic">@LuxeMaison</h2>
                <span className="text-xs font-sans tracking-widest uppercase text-gray-400">Share your style #LuxeLife</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-0 max-w-[1800px] mx-auto">
                {INSTAGRAM_PHOTOS.map((photo, i) => (
                    <div key={photo} className="aspect-square bg-gray-100 relative group overflow-hidden">
                        <img src={img(photo, 400)} alt={`Instagram post ${i + 1}`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center z-10">
                            <span className="text-white text-2xl">♥</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
