import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useFacultyContext } from '../../context/FacultyContext';
import { useCollegeContext } from '../../context/CollegeContext';
import bannerImage from '../../assets/university_gate.jpg';

export default function DoctorProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isRtl } = useThemeContext();
    const { facultyList } = useFacultyContext();
    const { colleges } = useCollegeContext();

    const member = facultyList.find(f => f.id === id);

    if (!member) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">person_off</span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {isRtl ? 'الصفحة غير موجودة' : 'Profile Not Found'}
                </h2>
                <button onClick={() => navigate('/faculty')} className="text-primary hover:underline mt-4 font-bold">
                    {isRtl ? 'العودة لهيئة التدريس' : 'Back to Faculty'}
                </button>
            </div>
        );
    }

    const memberColleges = (member.colleges || []).map(cId => colleges[cId]).filter(Boolean);

    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-24">
            {/* Dynamic Hero Banner */}
            <div className="h-72 md:h-96 relative overflow-hidden">
                <img src={bannerImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/10 to-slate-50 dark:to-slate-900"></div>
                <button 
                    onClick={() => navigate(-1)}
                    className="absolute top-8 left-8 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm transition-colors z-10 font-medium"
                >
                    <span className={`material-symbols-outlined ${isRtl ? 'rotate-180' : ''}`}>arrow_back</span>
                    {isRtl ? 'رجوع' : 'Go Back'}
                </button>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
                
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left Sidebar / Profile Card */}
                    <div className="w-full lg:w-1/3 flex flex-col gap-6">
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
                            <img 
                                src={member.image || 'https://via.placeholder.com/400x400?text=No+Image'} 
                                alt={member.name}
                                className="w-48 h-48 rounded-full object-cover ring-8 ring-white dark:ring-slate-800 shadow-2xl mb-6 -mt-32 bg-white"
                            />
                            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                                {member.name}
                            </h1>
                            <p className="text-lg text-primary font-medium mb-4">
                                {member.specialization || (isRtl ? 'عضو هيئة تدريس' : 'Faculty Member')}
                            </p>
                            <span className="px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6 bg-primary/10 text-primary text-center">
                                {isRtl ? (member.roleAr || 'عضو هيئة تدريس') : (member.role || 'Faculty Member')}
                            </span>

                            <div className="w-full flex flex-col gap-3 mt-2">
                                {member.email && (
                                    <a href={`mailto:${member.email}`} className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl transition-colors">
                                        <span className="material-symbols-outlined text-primary">mail</span>
                                        <span className="font-medium truncate">{member.email}</span>
                                    </a>
                                )}
                                {member.cv && (
                                    <a href={member.cv} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary text-white hover:bg-primary-dark rounded-xl transition-colors font-bold shadow-lg shadow-primary/30">
                                        <span className="material-symbols-outlined text-xl">description</span>
                                        {isRtl ? 'تنزيل السيرة الذاتية' : 'Download CV'}
                                    </a>
                                )}
                                {member.portfolio && (
                                    <a href={member.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary rounded-xl transition-all font-bold">
                                        <span className="material-symbols-outlined text-xl">language</span>
                                        {isRtl ? 'الموقع الشخصي' : 'Personal Website'}
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-2xl">
                                <span className="material-symbols-outlined text-3xl text-primary mb-2">menu_book</span>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-1">{member.publications || '0'}</h4>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{isRtl ? 'أبحاث' : 'Publications'}</p>
                            </div>
                            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-2xl">
                                <span className="material-symbols-outlined text-3xl text-emerald-500 mb-2">verified</span>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-1">{member.joined || 'N/A'}</h4>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{isRtl ? 'سنة الانضمام' : 'Joined'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Main Content */}
                    <div className="w-full lg:w-2/3 flex flex-col gap-6">
                        
                        {/* Biography */}
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                <span className="p-2 bg-primary/10 text-primary rounded-xl material-symbols-outlined">person</span>
                                {isRtl ? 'نبذة شخصية' : 'Biography'}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg whitespace-pre-line">
                                {member.bio || (isRtl ? 'لم يتم إضافة نبذة شخصية بعد.' : 'No biography added yet.')}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Office Hours */}
                            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                    <span className="p-2 bg-amber-500/10 text-amber-500 rounded-xl material-symbols-outlined">schedule</span>
                                    {isRtl ? 'الساعات المكتبية' : 'Office Hours'}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300 font-medium">
                                    {member.officeHours || (isRtl ? 'غير محدد' : 'Not specified')}
                                </p>
                            </div>

                            {/* Languages */}
                            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                    <span className="p-2 bg-blue-500/10 text-blue-500 rounded-xl material-symbols-outlined">translate</span>
                                    {isRtl ? 'اللغات' : 'Languages'}
                                </h3>
                                {member.languages && member.languages.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {member.languages.map((lang, idx) => (
                                            <span 
                                                key={idx}
                                                className="px-4 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200"
                                            >
                                                {lang}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-slate-500">{isRtl ? 'لا يوجد لغات محددة.' : 'No languages specified.'}</p>
                                )}
                            </div>
                        </div>

                        {/* Colleges */}
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                <span className="p-2 bg-indigo-500/10 text-indigo-500 rounded-xl material-symbols-outlined">account_balance</span>
                                {isRtl ? 'الكليات التابع لها' : 'Affiliated Colleges'}
                            </h3>
                            {memberColleges.length > 0 ? (
                                <div className="flex flex-wrap gap-3">
                                    {memberColleges.map(c => (
                                        <Link 
                                            key={c.id} 
                                            to={`/college/${c.id}`}
                                            className="group flex items-center gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-700/50 hover:bg-primary/5 dark:hover:bg-primary/10 rounded-2xl border border-slate-200 dark:border-slate-600 hover:border-primary/30 transition-all"
                                        >
                                            <span className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm text-primary material-symbols-outlined">
                                                {c.icon || 'school'}
                                            </span>
                                            <span className="font-bold text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">
                                                {isRtl ? c.nameAr : c.name}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-slate-500">{isRtl ? 'لا يوجد كليات محددة.' : 'No colleges specified.'}</p>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
