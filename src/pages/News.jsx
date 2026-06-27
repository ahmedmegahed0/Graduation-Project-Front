import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { useGlobalData } from '../context/GlobalDataContext';
import { useNavigate } from 'react-router-dom';

export default function News() {
    const { isRtl } = useThemeContext();
    const { news, media, events } = useGlobalData();
    const navigate = useNavigate();

    const latestNews = news ? [...news].reverse() : [];
    const featuredNews = latestNews.length > 0 ? latestNews[0] : null;
    const gridNews = latestNews.slice(1);

    return (
        <div className="flex flex-col w-full min-h-screen">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {/* Breadcrumbs */}
                <nav aria-label="Breadcrumb" className="flex mb-6 text-sm text-slate-500">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3 rtl:space-x-reverse">
                        <li className="inline-flex items-center">
                            <button onClick={() => navigate('/')} className="hover:text-primary transition-colors">
                                {isRtl ? 'الرئيسية' : 'Home'}
                            </button>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <span className={`material-symbols-outlined text-sm mx-1 ${isRtl ? 'rotate-180' : ''}`}>chevron_right</span>
                                <span className="font-medium text-slate-900 dark:text-slate-200">
                                    {isRtl ? 'الأخبار والفعاليات' : 'News & Events'}
                                </span>
                            </div>
                        </li>
                    </ol>
                </nav>

                {/* Featured Story Section */}
                {featuredNews && (
                    <section className="mb-16">
                        <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 aspect-[21/9] min-h-[500px] group cursor-pointer shadow-2xl shadow-slate-900/20 hover:shadow-primary/30 transition-all duration-700 border border-slate-100 dark:border-slate-800">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                style={{ backgroundImage: `url("${featuredNews.image || 'https://images.unsplash.com/photo-1541888081688-ea121a55b0a7?q=80&w=2070'}")` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100"></div>
                            
                            <div className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} p-8 sm:p-12 md:p-16 flex flex-col items-start gap-6 z-10 w-full`}>
                                <span className="bg-primary/90 text-slate-900 text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-[0_0_20px_rgba(201,162,39,0.4)] backdrop-blur-md">
                                    {isRtl ? 'أبرز الأخبار' : 'Featured Story'}
                                </span>
                                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] max-w-4xl tracking-tight break-words drop-shadow-lg">
                                    {isRtl ? featuredNews.titleAr : featuredNews.titleEn}
                                </h1>
                                <p className="text-slate-200 text-lg md:text-xl font-medium max-w-3xl line-clamp-2 md:line-clamp-none drop-shadow-md">
                                    {isRtl ? featuredNews.summaryAr : featuredNews.summaryEn}
                                </p>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-2 w-full sm:w-auto">
                                    <span className="flex items-center gap-2 text-white/90 text-sm font-bold bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2.5 rounded-2xl w-fit">
                                        <span className="material-symbols-outlined text-[18px]">calendar_month</span> {featuredNews.date}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                <div className="w-full">
                    {/* Latest News Grid */}
                    <div className="w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-6 gap-4">
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3 break-words">
                                {isRtl ? 'أحدث الأخبار' : 'Latest News'} <span className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50 shrink-0"></span>
                            </h2>
                            <div className="flex gap-2 shrink-0">
                                <button className="p-3 border-2 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all flex items-center justify-center">
                                    <span className="material-symbols-outlined">filter_list</span>
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {gridNews.map(n => (
                                <article key={n.id} className="bg-white dark:bg-slate-950 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-primary/5 dark:hover:border-primary/30 transition-all group cursor-pointer flex flex-col hover:-translate-y-1">
                                    <div
                                        className="aspect-video bg-cover bg-center overflow-hidden transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url("${n.image || 'https://images.unsplash.com/photo-1541888081688-ea121a55b0a7?q=80&w=2070'}")` }}
                                    ></div>
                                    <div className="p-8 flex flex-col flex-1">
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-primary bg-primary/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-primary/20">{isRtl ? 'أخبار' : 'News'}</span>
                                            <span className="text-slate-500 dark:text-slate-400 font-medium text-sm" dir="ltr">{n.date}</span>
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors leading-[1.3] break-words">
                                            {isRtl ? n.titleAr : n.titleEn}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-base font-medium leading-relaxed mb-6 line-clamp-3 flex-1">
                                            {isRtl ? n.summaryAr : n.summaryEn}
                                        </p>
                                        <span className="bg-slate-50 dark:bg-slate-900 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 group-hover:bg-primary group-hover:text-slate-900 group-hover:border-primary transition-all w-fit">
                                            {isRtl ? 'قراءة المزيد' : 'Read More'} <span className={`material-symbols-outlined text-base ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'} transition-transform`}>arrow_forward</span>
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="mt-12 flex justify-center">
                            <button className="border-2 border-primary text-slate-900 dark:text-primary font-bold py-3 px-10 rounded-lg bg-primary hover:bg-primary/90 dark:bg-transparent dark:hover:bg-primary dark:hover:text-slate-900 transition-all shadow-md">
                                {isRtl ? 'تحميل المزيد من الأخبار' : 'Load More News'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Upcoming Events Full-Width Section */}
                <section className="mt-20 mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white flex items-center gap-4 break-words">
                            {isRtl ? 'الأحداث القادمة' : 'Upcoming Events'} <span className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50 shrink-0"></span>
                        </h2>
                        <button className="text-sm font-bold text-primary bg-primary/10 hover:bg-primary hover:text-slate-900 py-3 px-8 rounded-xl transition-colors shadow-sm">
                            {isRtl ? 'عرض التقويم الكامل' : 'View Full Calendar'}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events && events.length > 0 ? (
                            events.map(event => {
                                const eventDate = new Date(event.date);
                                const isValidDate = !isNaN(eventDate.getTime());
                                return (
                                    <div key={event.id} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/40 dark:shadow-none hover:-translate-y-2 transition-transform duration-300 group">
                                        <div className="flex gap-6 mb-6 items-center">
                                            <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl w-20 h-20 flex-shrink-0 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                                                <span className="text-xs font-black text-primary uppercase leading-none mb-1">
                                                    {isValidDate ? eventDate.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'short' }) : '---'}
                                                </span>
                                                <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">
                                                    {isValidDate ? eventDate.getDate() : '--'}
                                                </span>
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2 leading-tight mb-2">
                                                    {isRtl ? event.titleAr : event.titleEn}
                                                </h4>
                                                <div className="flex flex-col gap-1">
                                                    <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-[16px]">schedule</span> {event.time}
                                                    </p>
                                                    <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-[16px]">location_on</span> {isRtl ? event.locationAr : event.locationEn}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="w-full bg-slate-50 dark:bg-white/5 hover:bg-primary hover:text-slate-900 text-slate-700 dark:text-slate-300 font-bold py-3 rounded-xl transition-all border border-slate-100 dark:border-white/5 group-hover:border-transparent">
                                            {isRtl ? 'تفاصيل الحدث' : 'Event Details'}
                                        </button>
                                    </div>
                                )
                            })
                        ) : (
                            <div className="col-span-full py-12 text-center text-slate-500 dark:text-slate-400 font-medium bg-slate-50 dark:bg-white/5 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-white/10">
                                {isRtl ? 'لا توجد أحداث قادمة حالياً.' : 'No upcoming events currently.'}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
