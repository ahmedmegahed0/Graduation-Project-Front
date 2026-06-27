import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';

export default function CenterCard({ center }) {
    const { isRtl } = useThemeContext();
    const navigate = useNavigate();

    return (
        <div 
            onClick={() => navigate(`/centers/${center.id}`)}
            className="group h-full flex flex-col bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-white/5 transform hover:-translate-y-1 cursor-pointer"
        >
            <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />
                <img 
                    src={center.image || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070'} 
                    alt={center.nameAr} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1 bg-primary/90 text-slate-900 backdrop-blur-md rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">
                        {center.category}
                    </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                        {center.nameAr}
                    </h3>
                </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between">
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {center.description}
                </p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all cursor-pointer">
                    <span>{isRtl ? 'اكتشف المزيد' : 'Discover More'}</span>
                    <span className={`material-symbols-outlined text-sm ${isRtl ? 'rotate-180' : ''}`}>
                        arrow_forward
                    </span>
                </div>
            </div>
        </div>
    );
}
