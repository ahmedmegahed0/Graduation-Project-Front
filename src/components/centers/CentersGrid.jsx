import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useGlobalData } from '../../context/GlobalDataContext';
import { useThemeContext } from '../../context/ThemeContext';
import CenterCard from './CenterCard';

export default function CentersGrid() {
    const { centers } = useGlobalData();
    const { isRtl } = useThemeContext();
    const location = useLocation();

    const activeCenters = useMemo(() => {
        const queryParams = new URLSearchParams(location.search);
        const categoryFilter = queryParams.get('category');
        
        let active = (centers || []).filter(c => c.status === 'active');
        if (categoryFilter) {
            active = active.filter(c => c.category === categoryFilter);
        }
        return active;
    }, [centers, location.search]);

    return (
        <div className="py-20 bg-slate-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 fade-in">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                        {isRtl ? 'المراكز والوحدات' : 'Centers & Units'}
                    </h2>
                    <div className="w-24 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        {isRtl 
                            ? 'نقدم مجموعة متميزة من المراكز والوحدات ذات الطابع الخاص لخدمة المجتمع الجامعي والمحلي في مختلف التخصصات.' 
                            : 'We offer a distinguished set of special centers and units to serve the university and local community in various disciplines.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {activeCenters.map((center, index) => (
                        <div key={center.id} className="slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                            <CenterCard center={center} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
