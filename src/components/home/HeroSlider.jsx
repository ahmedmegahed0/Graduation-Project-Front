import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useGlobalData } from '../../context/GlobalDataContext';

export default function HeroSlider() {
    const { isRtl } = useThemeContext();
    const { homeContent, isLoading } = useGlobalData();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Get slides from backend or fallback to empty array
    const slides = Array.isArray(homeContent?.heroSlides) && homeContent.heroSlides.length > 0 
        ? homeContent.heroSlides 
        : [];

    useEffect(() => {
        if (slides.length <= 1 || isPaused) return;
        const timer = setTimeout(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000); // 5 seconds per slide
        return () => clearTimeout(timer);
    }, [isPaused, currentSlide, slides.length]);

    const handleNextSlide = () => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
    };

    const handlePrevSlide = () => {
        setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <section
            className="relative w-full overflow-hidden group"
            style={{ height: '100svh', minHeight: '500px', maxHeight: '100vh' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {slides.length > 0 ? (
                <>
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id || index}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                        >
                            {/* Full-screen image */}
                            <img
                                src={slide.image || 'https://via.placeholder.com/1920x1080?text=No+Image'}
                                alt={slide.titleEn}
                                className="absolute inset-0 w-full h-full object-cover object-center select-none"
                                draggable="false"
                            />

                            {/* Very light overlay for text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30"></div>

                            {/* Text content */}
                            <div className={`absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-4 sm:px-6 md:px-10 lg:px-20 py-16 sm:py-20 md:py-24 transition-all duration-1000 delay-300 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-4 sm:gap-5 md:gap-6">

                                    {/* Badge */}
                                    <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 sm:px-4 md:px-5 py-1 sm:py-1.5 md:py-2 text-[9px] sm:text-[10px] md:text-sm font-bold uppercase tracking-widest text-primary backdrop-blur-sm shadow-xl">
                                        <span className="relative flex h-1.5 sm:h-2 w-1.5 sm:w-2 shrink-0">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-1.5 sm:h-2 w-1.5 sm:w-2 bg-primary"></span>
                                        </span>
                                        <span className="whitespace-nowrap">
                                            {isRtl ? 'مرحبًا بك في المستقبل' : 'Welcome to the Future'}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight sm:leading-[1.1] tracking-tight break-words text-center drop-shadow-2xl">
                                        {isRtl ? slide.titleAr || slide.titleEn : slide.titleEn || slide.titleAr}
                                    </h2>

                                    {/* Subtitle */}
                                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-100 font-medium max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed text-center drop-shadow-md">
                                        {isRtl ? slide.subtitleAr || slide.subtitleEn : slide.subtitleEn || slide.subtitleAr}
                                    </p>

                                    {/* Button */}
                                    {(slide.buttonTextEn || slide.buttonTextAr) && (
                                        <div className="mt-2 sm:mt-4 md:mt-6 flex justify-center w-full">
                                            <Link
                                                to={slide.buttonLink || '/'}
                                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-lg font-black text-white transition-all hover:bg-primary-600 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/40 active:scale-95"
                                            >
                                                {isRtl ? slide.buttonTextAr || slide.buttonTextEn : slide.buttonTextEn || slide.buttonTextAr}
                                                <span className="material-symbols-outlined text-lg sm:text-xl md:text-2xl rtl:-scale-x-100">arrow_forward</span>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Navigation Arrows */}
                    {slides.length > 1 && (
                        <>
                            <button
                                onClick={handlePrevSlide}
                                className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full bg-slate-900/50 border border-white/10 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 hover:bg-primary transition-all hover:scale-110 hidden sm:flex"
                            >
                                <span className="material-symbols-outlined text-lg sm:text-xl md:text-2xl rtl:-scale-x-100">arrow_back_ios_new</span>
                            </button>
                            <button
                                onClick={handleNextSlide}
                                className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full bg-slate-900/50 border border-white/10 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 hover:bg-primary transition-all hover:scale-110 hidden sm:flex"
                            >
                                <span className="material-symbols-outlined text-lg sm:text-xl md:text-2xl rtl:-scale-x-100">arrow_forward_ios</span>
                            </button>
                        </>
                    )}

                    {/* Navigation Dots */}
                    {slides.length > 1 && (
                        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-3">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`transition-all duration-300 rounded-full bg-white ${index === currentSlide ? 'w-6 sm:w-8 h-2 sm:h-2.5 opacity-100 shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'w-2 sm:w-2.5 h-2 sm:h-2.5 opacity-50 hover:opacity-100 hover:scale-125'}`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </>
            ) : isLoading ? (
                // Loading State
                <div className="absolute inset-0 z-0 bg-slate-900 flex flex-col items-center justify-center">
                    <span className="relative flex h-10 w-10 shrink-0 mb-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-10 w-10 bg-primary"></span>
                    </span>
                    <h2 className="text-white text-xl font-bold animate-pulse">
                        {isRtl ? 'جاري تحميل المنصة...' : 'Loading Platform...'}
                    </h2>
                </div>
            ) : (
                // Fallback if no slides
                <>
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8dvWa9lBgWUVEOML6aEXp6QY1X52QfnlNXgm43kwDhQ8rRSIPf214c6e2cV5Ri5Sghe83LIo1AEMRMCZEVqZgjof8Br1xVpppFHIxn4RLY00iNvhvPYbY9AqkxMRbdpEMJyARvQ5wLN6R-nC2Zzd1nCJScu18wPVF5qpvC75wG0YNUJckBLlixlH-xq3Ihflg1ILKW5SHNqkScujIkITGnE4SS840zQL5hPdTpKRXru6HAAwsUKSaOzAc1dBP1EnUBOfKZ_GErP2l"
                            alt="Sadat University"
                            className="absolute inset-0 w-full h-full object-cover object-center select-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30"></div>
                    </div>

                    <div className="relative z-10 w-full h-full px-4 sm:px-6 md:px-10 lg:px-20 flex flex-col justify-center items-center text-center">
                        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
                            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight sm:leading-[1.1] tracking-tight break-words text-center drop-shadow-2xl">
                                {isRtl ? 'جامعة مدينة السادات' : 'University of Sadat City'}
                            </h2>
                            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-100 font-medium mt-4 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed text-center drop-shadow-md">
                                {isRtl ? 'تمكين المستقبل من خلال التعليم الذكي' : 'Empowering the Future Through Smart Education'}
                            </p>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}
