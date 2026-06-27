import React, { useState } from 'react';
import { useThemeContext } from '../../context/ThemeContext';
import { useGlobalData } from '../../context/GlobalDataContext';

export default function StudentProjects() {
    const { isRtl } = useThemeContext();
    const { studentProjects } = useGlobalData();
    const [activeIndex, setActiveIndex] = useState(0);

    if (!studentProjects || studentProjects.length === 0) return null;

    return (
        <section className="bg-white dark:bg-slate-950 py-24 px-6 lg:px-8 transition-colors">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-4">
                    <div>
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight break-words">
                            {isRtl ? 'الابتكار ومشاريع الطلاب' : 'Innovation Hub & Top Projects'}
                        </h3>
                        <p className="mt-4 text-base md:text-lg text-slate-600 dark:text-slate-400 font-medium max-w-2xl">
                            {isRtl 
                                ? 'نحتفي بإنجازات طلابنا التي تحول الأفكار الأكاديمية إلى حلول واقعية ومبتكرة تخدم المجتمع.' 
                                : 'Celebrating our students\' achievements that transform academic ideas into real-world, innovative solutions for the community.'}
                        </p>
                    </div>
                </div>

                {/* Expanding Accordion Container */}
                <div className="flex flex-col lg:flex-row gap-4 h-[600px] w-full">
                    {studentProjects.map((project, index) => {
                        const isActive = activeIndex === index;
                        return (
                            <div 
                                key={project.id} 
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => setActiveIndex(index)}
                                className={`relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-700 ease-in-out ${
                                    isActive 
                                        ? 'lg:flex-[3] flex-[3] shadow-2xl shadow-primary/20 ring-1 ring-white/10' 
                                        : 'lg:flex-[1] flex-1 opacity-80 hover:opacity-100'
                                }`}
                            >
                                {/* Background Image */}
                                <img 
                                    src={project.image} 
                                    alt={isRtl ? project.titleAr : project.titleEn} 
                                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${
                                        isActive ? 'scale-105' : 'scale-100 grayscale-[50%]'
                                    }`}
                                />
                                
                                {/* Overlay Gradient */}
                                <div className={`absolute inset-0 transition-opacity duration-700 ${isActive ? 'bg-gradient-to-t from-black/95 via-black/40 to-transparent' : 'bg-black/60'}`}></div>
                                
                                {/* Content for Active Item */}
                                <div className={`absolute inset-0 p-6 md:p-8 flex flex-col justify-end transition-opacity duration-700 ${isActive ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'}`}>
                                    <div className="flex gap-2 mb-4">
                                        <span className="bg-primary/90 backdrop-blur-sm text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full shadow-sm uppercase tracking-wider">
                                            {isRtl ? project.collegeAr : project.collegeEn}
                                        </span>
                                    </div>
                                    <h4 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4 leading-tight drop-shadow-lg">
                                        {isRtl ? project.titleAr : project.titleEn}
                                    </h4>
                                    <p className="text-slate-200 text-sm md:text-lg leading-relaxed max-w-2xl line-clamp-3 md:line-clamp-none drop-shadow-md">
                                        {isRtl ? project.descriptionAr : project.descriptionEn}
                                    </p>
                                </div>

                                {/* Title for Inactive Items */}
                                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${!isActive ? 'opacity-100 delay-200' : 'opacity-0 pointer-events-none'}`}>
                                    <h4 className="text-lg md:text-xl font-bold text-white whitespace-nowrap absolute lg:-rotate-90 tracking-wider bottom-6 lg:bottom-auto drop-shadow-lg">
                                        {isRtl ? project.titleAr : project.titleEn}
                                    </h4>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
