import { img, PHOTOS } from "@/lib/images";

const LOOKS = [
    { photo: PHOTOS.lookbookMain, alt: "Lookbook 1", label: "View Look 01", large: true },
    { photo: PHOTOS.lookbookTwo, alt: "Lookbook 2" },
    { photo: PHOTOS.lookbookThree, alt: "Lookbook 3" },
    { photo: PHOTOS.lookbookFour, alt: "Lookbook 4", wide: true },
];

export default function Lookbook() {
    return (
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-stone-100">
            <div className="max-w-7xl mx-auto text-center mb-8 sm:mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-didot italic text-gray-900 mb-3 sm:mb-4">Summer 2026</h2>
                <p className="text-xs font-sans tracking-[0.2em] text-crimson uppercase">The Riviera Lookbook</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 auto-rows-[120px] sm:auto-rows-[160px] md:auto-rows-[180px] lg:grid-rows-2 lg:h-[600px]">
                <div className="col-span-2 row-span-2 bg-gray-300 relative group overflow-hidden min-h-[200px] sm:min-h-[260px]">
                    <img src={img(LOOKS[0].photo, 800)} alt={LOOKS[0].alt} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="text-white border border-white px-4 sm:px-8 py-2 sm:py-3 text-[10px] sm:text-xs uppercase tracking-widest">View Look 01</span>
                    </div>
                </div>
                <div className="relative overflow-hidden min-h-[120px]"><img src={img(LOOKS[1].photo, 400)} alt={LOOKS[1].alt} className="absolute inset-0 h-full w-full object-cover" /></div>
                <div className="relative overflow-hidden min-h-[120px]"><img src={img(LOOKS[2].photo, 400)} alt={LOOKS[2].alt} className="absolute inset-0 h-full w-full object-cover" /></div>
                <div className="col-span-2 relative overflow-hidden min-h-[140px] sm:min-h-[180px]"><img src={img(LOOKS[3].photo, 800)} alt={LOOKS[3].alt} className="absolute inset-0 h-full w-full object-cover" /></div>
            </div>

            <div className="text-center mt-8 sm:mt-12">
                <button className="bg-black text-white px-8 sm:px-12 py-3 sm:py-4 text-xs font-sans uppercase tracking-[0.2em] hover:bg-crimson transition">View All Looks</button>
            </div>
        </section>
    );
}
