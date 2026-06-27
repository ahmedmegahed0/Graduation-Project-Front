import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGlobalData } from '../context/GlobalDataContext';
import { useThemeContext } from '../context/ThemeContext';

export default function PublicCenterDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { centers, centerCategories } = useGlobalData();
    const { isRtl } = useThemeContext();

    const center = (centers || []).find(c => c.id === id && c.status === 'active');

    const hasStats = center?.stats && (Number(center.stats.members) > 0 || Number(center.stats.courses) > 0 || Number(center.stats.rating) > 0);
    const hasVision = !!center?.visionAr?.trim() || !!center?.visionEn?.trim();
    const hasMission = !!center?.missionAr?.trim() || !!center?.missionEn?.trim();
    const hasServices = (center?.servicesAr && center.servicesAr.length > 0) || (center?.servicesEn && center.servicesEn.length > 0);
    const hasContact = (center?.contact && (center.contact.phone?.trim() || center.contact.email?.trim() || center.contact.location?.trim())) || center?.officialUrl?.trim();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!center) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-gray-900">
                <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-4">search_off</span>
                <p className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                    {isRtl ? 'عفواً، هذا المركز غير متاح حالياً' : 'Sorry, this center is currently unavailable'}
                </p>
                <button 
                    onClick={() => navigate('/centers')}
                    className="px-6 py-3 bg-primary text-slate-900 font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                >
                    {isRtl ? 'العودة للمراكز والوحدات' : 'Back to Centers & Units'}
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-gray-900 pt-20 pb-12 font-display">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
                <img 
                    src={center.image || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f'} 
                    alt={isRtl ? center.nameAr : (center.nameEn || center.nameAr)}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="text-center px-4 max-w-4xl mx-auto fade-in slide-up">
                        <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary border border-primary/30 backdrop-blur-md rounded-full text-sm font-bold uppercase tracking-widest mb-6 shadow-lg shadow-primary/10">
                            {(() => {
                                const cat = (centerCategories || []).find(c => (typeof c === 'object' ? c.id === center.category : c === center.category));
                                if (!cat) return center.category;
                                return typeof cat === 'object' ? (isRtl ? cat.nameAr : cat.nameEn) : cat;
                            })()}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            {isRtl ? center.nameAr : (center.nameEn || center.nameAr)}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30 space-y-8">
                
                {/* Stats Bar */}
                {hasStats && (
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-slate-100 dark:border-white/5 p-6 md:p-8 flex flex-col md:flex-row items-center justify-around gap-6">
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{center.stats.members}+</p>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{isRtl ? 'مستفيد' : 'Beneficiaries'}</p>
                        </div>
                        <div className="hidden md:block w-px h-12 bg-slate-200 dark:bg-white/10"></div>
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{center.stats.courses}</p>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{isRtl ? 'برنامج متاح' : 'Programs'}</p>
                        </div>
                        <div className="hidden md:block w-px h-12 bg-slate-200 dark:bg-white/10"></div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-1">
                                <p className="text-3xl font-black text-slate-900 dark:text-white">{center.stats.rating}</p>
                                <span className="material-symbols-outlined text-amber-500 text-3xl">star</span>
                            </div>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{isRtl ? 'التقييم' : 'Rating'}</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left/Right Column: Main Info */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Overview / Description */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-slate-100 dark:border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors">
                            <div className="absolute -right-4 -top-4 text-slate-50 dark:text-white/5 opacity-50 group-hover:scale-110 transition-transform duration-500">
                                <span className="material-symbols-outlined text-9xl">info</span>
                            </div>
                            <div className="relative z-10">
                                <div className="h-12 w-12 bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                    <span className="material-symbols-outlined text-2xl">subject</span>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    {isRtl ? 'نبذة عن المركز' : 'Overview'}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg whitespace-pre-line">
                                    {isRtl ? center.descriptionAr : (center.descriptionEn || center.descriptionAr)}
                                </p>
                            </div>
                        </div>

                        {/* Vision & Mission */}
                        {(hasVision || hasMission) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {hasVision && (
                                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-slate-100 dark:border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors">
                                        <div className="absolute -right-4 -top-4 text-slate-50 dark:text-white/5 opacity-50 group-hover:scale-110 transition-transform duration-500">
                                            <span className="material-symbols-outlined text-9xl">lightbulb</span>
                                        </div>
                                        <div className="relative z-10">
                                            <div className="h-12 w-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                                <span className="material-symbols-outlined text-2xl">visibility</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{isRtl ? 'رؤيتنا' : 'Our Vision'}</h3>
                                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {isRtl ? center.visionAr : center.visionEn}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {hasMission && (
                                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-slate-100 dark:border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors">
                                        <div className="absolute -right-4 -top-4 text-slate-50 dark:text-white/5 opacity-50 group-hover:scale-110 transition-transform duration-500">
                                            <span className="material-symbols-outlined text-9xl">flag</span>
                                        </div>
                                        <div className="relative z-10">
                                            <div className="h-12 w-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                                <span className="material-symbols-outlined text-2xl">track_changes</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{isRtl ? 'رسالتنا' : 'Our Mission'}</h3>
                                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {isRtl ? center.missionAr : center.missionEn}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Services */}
                        {hasServices && (
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-slate-100 dark:border-white/5">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                                    <span className="w-1.5 h-8 bg-primary rounded-full"></span>
                                    {isRtl ? 'الخدمات المُقدمة' : 'Services Offered'}
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {(isRtl ? center.servicesAr : center.servicesEn)?.map((service, idx) => (
                                        <div key={idx} className="flex items-start gap-4 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-white/10">
                                            <div className="h-8 w-8 bg-primary/20 text-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                                <span className="material-symbols-outlined text-sm font-bold">check</span>
                                            </div>
                                            <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Contact & Quick Links */}
                    {hasContact && (
                        <div className="space-y-8">
                            <div className="bg-slate-900 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-primary/10"></div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
                                        {isRtl ? 'تواصل معنا' : 'Contact Us'}
                                    </h3>
                                    <div className="space-y-6">
                                        {center.contact?.phone?.trim() && (
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-primary shrink-0 backdrop-blur-sm">
                                                    <span className="material-symbols-outlined">call</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs uppercase font-bold text-slate-400 tracking-widest mb-1">{isRtl ? 'رقم الهاتف' : 'Phone'}</p>
                                                    <p className="text-white font-medium" dir="ltr">{center.contact.phone}</p>
                                                </div>
                                            </div>
                                        )}
                                        {center.contact?.email?.trim() && (
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-primary shrink-0 backdrop-blur-sm">
                                                    <span className="material-symbols-outlined">mail</span>
                                                </div>
                                                <div className="flex-1 overflow-hidden">
                                                    <p className="text-xs uppercase font-bold text-slate-400 tracking-widest mb-1">{isRtl ? 'البريد' : 'Email'}</p>
                                                    <p className="text-white font-medium truncate">{center.contact.email}</p>
                                                </div>
                                            </div>
                                        )}
                                        {center.contact?.location?.trim() && (
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-primary shrink-0 backdrop-blur-sm">
                                                    <span className="material-symbols-outlined">location_on</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs uppercase font-bold text-slate-400 tracking-widest mb-1">{isRtl ? 'المقر' : 'Location'}</p>
                                                    <p className="text-white font-medium leading-relaxed">{center.contact.location}</p>
                                                </div>
                                            </div>
                                        )}
                                        {center.officialUrl?.trim() && (
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-blue-400 shrink-0 backdrop-blur-sm">
                                                    <span className="material-symbols-outlined">language</span>
                                                </div>
                                                <div className="flex-1 overflow-hidden">
                                                    <p className="text-xs uppercase font-bold text-slate-400 tracking-widest mb-1">{isRtl ? 'الموقع الإلكتروني' : 'Website'}</p>
                                                    <a 
                                                        href={center.officialUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer" 
                                                        className="text-blue-400 hover:text-blue-300 font-bold truncate block transition-colors"
                                                        dir="ltr"
                                                    >
                                                        {center.officialUrl}
                                                    </a>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
