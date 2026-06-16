"use client";

import { useState, useEffect } from "react";
import { PHOTOS } from "@/lib/images";

type Slide = {
  photo: string;
  title: string;
  subtitle: string;
  /** Fine-tune focal point per breakpoint (object-position) */
  position: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
};

const slides: Slide[] = [
  {
    photo: PHOTOS.journalMarais,
    title: "SPRING 2025",
    subtitle: "The Art of Elegance",
    position: { mobile: "center 22%", tablet: "center 30%", desktop: "center center" },
  },
  {
    photo: PHOTOS.heroSlide2,
    title: "HAUTE COUTURE",
    subtitle: "Timeless Sophistication",
    position: { mobile: "center 25%", tablet: "center 35%", desktop: "center center" },
  },
];

function HeroImage({ slide, active }: { slide: Slide; active: boolean }) {
  return (
    <div className="absolute inset-0">
      <img
        src={slide.photo}
        alt=""
        aria-hidden={active ? undefined : true}
        className="hero-image absolute inset-0 h-full w-full object-cover"
        loading={active ? "eager" : "lazy"}
        fetchPriority={active ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
      <section className="relative w-full h-screen overflow-hidden bg-gray-900">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-2000 ${index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            style={
              {
                "--hero-pos-mobile": slide.position.mobile,
                "--hero-pos-tablet": slide.position.tablet,
                "--hero-pos-desktop": slide.position.desktop,
              } as React.CSSProperties
            }
          >
            <HeroImage slide={slide} active={index === currentSlide} />

            <div className="absolute inset-0 bg-linear-to-t from-crimson/80 via-crimson/50 to-transparent" />

            <div className="relative h-full flex items-end pb-20 sm:pb-28 lg:pb-32">
              <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl">
                  <div className="overflow-hidden mb-4 sm:mb-6">
                    <div className={`transition-transform duration-1000 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                      <div className="inline-block border border-gold/50 px-4 py-1.5 sm:px-6 sm:py-2 backdrop-blur-sm">
                        <span className="text-gold text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase">New Collection</span>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden mb-3 sm:mb-4">
                    <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-white tracking-tight leading-[0.95] transition-transform duration-1000 delay-300 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                      {slide.title}
                    </h1>
                  </div>

                  <div className="overflow-hidden mb-8 sm:mb-10 lg:mb-12">
                    <p className={`text-base sm:text-xl md:text-2xl text-white/80 font-light tracking-wide sm:tracking-widest transition-transform duration-1000 delay-500 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                      {slide.subtitle}
                    </p>
                  </div>

                  <div className="overflow-hidden">
                    <button className={`group border border-gold text-gold px-6 py-3 sm:px-10 sm:py-3.5 lg:px-12 lg:py-4 hover:bg-gold hover:text-black duration-500 transition-transform delay-700 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                      <span className="text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase">Explore Collection</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-8 sm:bottom-10 lg:bottom-12 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`transition-all duration-500 ${index === currentSlide ? "w-8 sm:w-12 h-0.5 bg-gold" : "w-8 sm:w-12 h-0.5 bg-white/30"}`}
            />
          ))}
        </div>
      </section>
  );
};

export default Hero;
