import { img, PHOTOS } from "@/lib/images";

export default function VideoCampaign() {
    return (
        <section className="relative min-h-[clamp(20rem,70svh,48rem)] bg-black flex items-center justify-center overflow-hidden">
            <img
                src={img(PHOTOS.videoNoir, 1600)}
                alt="Video Campaign"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />

            <div className="relative z-10 text-center text-white px-4 sm:px-8">
                <span className="text-xs font-sans tracking-[0.4em] uppercase mb-4 sm:mb-6 block animate-pulse">Now Playing</span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-didot italic mb-6 sm:mb-8 mix-blend-difference">Noir et Blanc</h2>
                <button className="w-16 h-16 sm:w-20 sm:h-20 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition duration-500 mx-auto">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-current border-b-[8px] border-b-transparent ml-1"></div>
                </button>
            </div>
        </section>
    );
}
