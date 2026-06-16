import { img, PHOTOS } from "@/lib/images";

export default function BrandStory() {
    return (
        <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-stone-50">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
                <div className="relative h-[280px] sm:h-[400px] lg:h-[600px] w-full">
                    <img src={img(PHOTOS.brandHeritage, 800, 1000)} alt="Brand Heritage" className="absolute inset-0 w-full h-full object-cover object-center" />
                    <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 bg-white p-6 sm:p-8 max-w-[220px] sm:max-w-xs shadow-xl hidden sm:block">
                        <p className="font-didot italic text-lg sm:text-2xl text-gray-900">&ldquo;Elegance is refusal.&rdquo;</p>
                        <p className="mt-3 sm:mt-4 text-xs font-sans tracking-widest text-gray-400 uppercase">— Coco Chanel</p>
                    </div>
                </div>
                <div>
                    <span className="text-crimson font-sans text-xs tracking-[0.2em] uppercase mb-3 sm:mb-4 block">Our Heritage</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-didot italic text-gray-900 mb-6 sm:mb-8 leading-tight">
                        Crafting the future<br />of luxury.
                    </h2>
                    <div className="w-12 h-1 bg-gray-900 mb-6 sm:mb-8"></div>
                    <p className="text-gray-600 leading-loose mb-4 sm:mb-6 font-light text-base sm:text-lg">
                        Since 1924, we have been at the forefront of fashion innovation. Combining traditional French tailoring with modern sensibilities, our atelier produces garments that are timeless yet revolutionary.
                    </p>
                    <p className="text-gray-600 leading-loose mb-6 sm:mb-8 font-light text-base sm:text-lg">
                        Every stitch tells a story of dedication, precision, and an unwavering commitment to beauty.
                    </p>
                    <button className="text-black border-b border-black pb-1 uppercase tracking-widest text-xs font-bold hover:text-crimson hover:border-crimson transition">Read Full Story</button>
                </div>
            </div>
        </section>
    );
}
