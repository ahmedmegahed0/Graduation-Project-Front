import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useThemeContext } from '../../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { useGlobalData } from '../../../context/GlobalDataContext';
import { supabase } from '../../../lib/supabase';

export default function SuperAdminOverview() {
    const { isRtl, isDarkMode } = useThemeContext();
    const navigate = useNavigate();
    const { universities, rankings } = useGlobalData();

    const [activeTab, setActiveTab] = useState('universities');
    const [stats, setStats] = useState({
        totalEnrollment: 0,
        activeColleges: 0,
        facultyCount: 0,
        activeCenters: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            const [
                { count: profilesCount },
                { count: collegesCount },
                { count: staffCount },
                { count: centersCount }
            ] = await Promise.all([
                supabase.from('profiles').select('*', { count: 'exact', head: true }),
                supabase.from('colleges').select('*', { count: 'exact', head: true }),
                supabase.from('staff').select('*', { count: 'exact', head: true }),
                supabase.from('centers').select('*', { count: 'exact', head: true })
            ]);
            setStats({
                totalEnrollment: profilesCount || 0,
                activeColleges: collegesCount || 0,
                facultyCount: staffCount || 0,
                activeCenters: centersCount || 0
            });
        };
        fetchStats();
    }, []);



    const renderedUniversities = useMemo(() => universities.map((uni) => (
        <tr key={uni.id} className="hover:bg-primary/5 transition-colors group">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 p-1 bg-black/5 dark:bg-white/5">
                        <img alt={uni.nameEn} className="w-full h-full object-cover rounded-lg" loading="lazy" src={uni.image} />
                    </div>
                    <div>
                        <p className="font-bold text-sm cursor-pointer hover:underline" onClick={() => navigate(`/universities/${uni.category}`)}>
                            {isRtl ? uni.nameAr : uni.nameEn}
                        </p>
                        <p className="text-[10px] font-bold text-primary uppercase" dir="ltr">{uni.category}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 text-center">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-xs font-bold text-slate-900 dark:text-white">{uni.category}</span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <p className="text-sm font-medium">{uni.students}</p>
            </td>
            <td className={`px-6 py-4 ${isRtl ? 'text-left' : 'text-right'}`}>
                <div className={`flex ${isRtl ? 'justify-start' : 'justify-end'} gap-1`}>
                    <button
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                        title={isRtl ? "عرض" : "View"}
                        onClick={() => navigate(`/universities/${uni.category}`)}
                    ><span className="material-symbols-outlined text-lg">open_in_new</span></button>
                </div>
            </td>
        </tr>
    )), [universities, isRtl, navigate]);

    const renderedRankings = useMemo(() => rankings.map((ranking) => (
        <tr key={ranking.slug} className="hover:bg-primary/5 transition-colors group">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 p-1 bg-black/5 dark:bg-white/5 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">emoji_events</span>
                    </div>
                    <div>
                        <p className="font-bold text-sm cursor-pointer hover:underline" onClick={() => navigate(`/rankings/${ranking.slug}`)}>
                            {isRtl ? ranking.title : ranking.breadcrumb}
                        </p>
                        <p className="text-[10px] font-bold text-primary uppercase" dir="ltr">Slug: {ranking.slug}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 text-center"></td>
            <td className="px-6 py-4 whitespace-nowrap"></td>
            <td className={`px-6 py-4 ${isRtl ? 'text-left' : 'text-right'}`}>
                <div className={`flex ${isRtl ? 'justify-start' : 'justify-end'} gap-1`}>
                    <button
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                        title={isRtl ? "عرض" : "View"}
                        onClick={() => navigate(`/rankings/${ranking.slug}`)}
                    ><span className="material-symbols-outlined text-lg">open_in_new</span></button>
                </div>
            </td>
        </tr>
    )), [rankings, isRtl, navigate]);

    return (
        <div className="p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm hover:border-primary/30 transition-colors group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{isRtl ? 'إجمالي المسجلين' : 'Total Enrollment'}</p>
                            <p className="text-3xl font-bold mt-2 tracking-tight group-hover:text-primary transition-colors text-slate-900 dark:text-white">
                                {stats.totalEnrollment.toLocaleString()}
                            </p>
                            <div className="flex items-center gap-1 mt-3 text-emerald-500 font-bold text-[10px] uppercase">
                                <span>{isRtl ? 'مستخدمين' : 'System Users'}</span>
                            </div>
                        </div>
                        <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">groups</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm hover:border-primary/30 transition-colors group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{isRtl ? 'الكليات النشطة' : 'Active Colleges'}</p>
                            <p className="text-3xl font-bold mt-2 tracking-tight group-hover:text-primary transition-colors text-slate-900 dark:text-white">
                                {stats.activeColleges.toLocaleString()}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-3 font-bold uppercase tracking-wider">{isRtl ? 'كليات مسجلة' : 'Registered Colleges'}</p>
                        </div>
                        <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">domain</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm hover:border-primary/30 transition-colors group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{isRtl ? 'عدد أعضاء هيئة التدريس' : 'Faculty Count'}</p>
                            <p className="text-3xl font-bold mt-2 tracking-tight group-hover:text-primary transition-colors text-slate-900 dark:text-white">
                                {stats.facultyCount.toLocaleString()}
                            </p>
                            <div className="flex items-center gap-1 mt-3 text-emerald-500 font-bold text-[10px] uppercase">
                                <span>{isRtl ? 'موظفين وأكاديميين' : 'Staff Members'}</span>
                            </div>
                        </div>
                        <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">school</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm hover:border-primary/30 transition-colors group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{isRtl ? 'المراكز والوحدات' : 'Centers & Units'}</p>
                            <p className="text-3xl font-bold mt-2 tracking-tight group-hover:text-primary transition-colors text-slate-900 dark:text-white">
                                {stats.activeCenters.toLocaleString()}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-3 font-bold uppercase tracking-wider">{isRtl ? 'مركز ووحدة' : 'Active Centers'}</p>
                        </div>
                        <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">business_center</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Colleges Table */}
            <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <div className="w-1 h-6 bg-primary rounded-full"></div>
                        <div className="flex gap-4">
                            <button onClick={() => setActiveTab('universities')} className={`text-base font-bold uppercase tracking-widest ${activeTab === 'universities' ? 'text-primary' : 'text-slate-500 dark:text-slate-400'} transition-colors`}>
                                {isRtl ? 'الجامعات' : 'Universities'}
                            </button>
                            <button onClick={() => setActiveTab('rankings')} className={`text-base font-bold uppercase tracking-widest ${activeTab === 'rankings' ? 'text-primary' : 'text-slate-500 dark:text-slate-400'} transition-colors`}>
                                {isRtl ? 'التصنيفات' : 'Rankings'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-xl overflow-x-auto">
                    <table className={`w-full ${isRtl ? 'text-right' : 'text-left'}`}>
                        <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isRtl ? 'الكيان' : 'Entity'}</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">{activeTab === 'universities' ? (isRtl ? 'الفئة' : 'Category') : ''}</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{activeTab === 'universities' ? (isRtl ? 'الطلاب' : 'Students') : ''}</th>
                                <th className={`px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isRtl ? 'text-left' : 'text-right'}`}>{isRtl ? 'إجراءات' : 'Actions'}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-900 dark:text-white">
                            {activeTab === 'universities' ? renderedUniversities : renderedRankings}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
