import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useThemeContext } from '../context/ThemeContext';
import { useCollegeContext } from '../context/CollegeContext';
import { useFacultyContext } from '../context/FacultyContext';
import FacultyCard from '../components/faculty/FacultyCard';

export default function DynamicCollege() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isRtl } = useThemeContext();
    const { colleges } = useCollegeContext();
    const { facultyList } = useFacultyContext();
    
    const college = colleges[id];
    
    if (!college) {
        return (
            <div className="flex h-[60vh] flex-col items-center justify-center text-center px-4">
                <span className="material-symbols-outlined text-[6rem] text-slate-300 mb-6">school</span>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                    {isRtl ? 'الكلية غير موجودة' : 'College Not Found'}
                </h1>
                <p className="text-slate-500 max-w-md">
                    {isRtl ? 'عذراً، لم نتمكن من العثور على الصفحة الخاصة بهذه الكلية.' : 'Sorry, we could not find the page for this college.'}
                </p>
                <button 
                    onClick={() => navigate('/colleges')}
                    className="mt-8 px-6 py-3 bg-primary text-slate-900 font-bold rounded-xl hover:bg-primary/90 transition-all"
                >
                    {isRtl ? 'العودة للكليات' : 'Back to Colleges'}
                </button>
            </div>
        );
    }

    const filteredFaculty = facultyList.filter(f => f.colleges && f.colleges.includes(id))
        .sort((a, b) => {
            if (a.role === 'doctor' && b.role !== 'doctor') return -1;
            if (a.role !== 'doctor' && b.role === 'doctor') return 1;
            return 0;
        })
        .slice(0, 4);

    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white py-20 dark:bg-slate-900 lg:py-32 transition-colors">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid items-center gap-16 lg:grid-cols-2">
                        <div className="flex flex-col gap-8">
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 w-fit px-5 py-2 text-sm font-black text-primary dark:bg-primary/20 border border-primary/20">
                                <span className="material-symbols-outlined text-sm">verified</span>
                                {isRtl ? 'التميز الأكاديمي' : 'Academic Excellence'}
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white lg:text-6xl">
                                {isRtl ? college.nameAr : college.name}
                            </h1>
                            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-medium max-w-xl">
                                {isRtl
                                    ? `مرحباً بك في ${college.nameAr}. صرح تعليمي رائد يهدف لتخريج كفاءات متميزة للمستقبل.`
                                    : `Welcome to the ${college.name}. A leading educational institution aiming to graduate distinguished competencies for the future.`}
                            </p>
                            <div className="flex flex-wrap gap-4 mt-4">
                                <a href="#departments" className="flex h-14 items-center justify-center rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-transparent px-8 text-lg font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                                    {isRtl ? 'عرض الأقسام' : 'View Departments'}
                                </a>
                            </div>
                        </div>
                        <div className="relative">
                            <div
                                className="aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] bg-slate-200 dark:bg-slate-800 shadow-2xl lg:aspect-[4/3]"
                                style={{ backgroundImage: `url("${college.image || 'https://images.unsplash.com/photo-1541888081688-ea121a55b0a7?q=80&w=2070'}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            ></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dean's Message (If available) */}
            {college.deanSection && (
            <section className="bg-slate-50 py-24 dark:bg-slate-950 transition-colors" id="dean">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-[2.5rem] bg-white p-10 shadow-xl shadow-slate-200/40 dark:shadow-none dark:bg-slate-900 lg:p-16 transition-colors border border-slate-100 dark:border-slate-800">
                        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-start">
                            <div className="relative shrink-0">
                                <div
                                    className="h-72 w-72 overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800"
                                    style={{ backgroundImage: `url("${college?.deanSection?.image || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2076'}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                ></div>
                                <div className={`absolute -bottom-6 ${isRtl ? '-left-6' : '-right-6'} flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-slate-900 shadow-xl shadow-primary/20`}>
                                    <span className="material-symbols-outlined text-3xl">format_quote</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-8 w-full">
                                <div>
                                    <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">{isRtl ? 'رسالة ترحيب العميد' : "Dean's Welcome Message"}</h2>
                                    <p className="mt-2 text-xl font-bold text-primary">{isRtl ? college?.deanSection?.nameAr : college?.deanSection?.name}</p>
                                </div>
                                <div className="space-y-6 text-slate-600 dark:text-slate-400 text-lg font-medium leading-relaxed">
                                    <p className="italic">
                                        "{isRtl ? college?.deanSection?.messageAr : college?.deanSection?.message}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            )}

            {/* Departments Grid */}
            <section className="py-24 bg-white dark:bg-slate-900 transition-colors" id="departments">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-16 text-center">
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">{isRtl ? 'أقسام الكلية' : 'College Departments'}</h2>
                        <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-primary"></div>
                    </div>
                    {college.departments && college.departments.length > 0 ? (
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {college.departments.map(dept => (
                                <div key={dept.id} className="group flex flex-col rounded-[2rem] border border-slate-100 bg-white p-10 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 dark:border-slate-800 dark:bg-slate-950/50 hover:-translate-y-1">
                                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                                        <span className="material-symbols-outlined text-3xl">{dept.icon || 'school'}</span>
                                    </div>
                                    <h3 className="mb-4 text-2xl font-black text-slate-900 dark:text-white">{isRtl ? dept.nameAr : dept.name}</h3>
                                    <p className="mb-8 text-base font-medium text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                                        {isRtl ? dept.descriptionAr : dept.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-slate-500 py-12">
                            {isRtl ? 'لا توجد أقسام حالياً.' : 'No departments currently available.'}
                        </div>
                    )}
                </div>
            </section>

            {/* Faculty Staff Section Preview */}
            <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors" id="faculty">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 dark:text-white capitalize">{isRtl ? 'هيئة التدريس' : 'Faculty Staff'}</h2>
                            <div className="mt-4 h-1.5 w-24 rounded-full bg-primary"></div>
                        </div>
                        <a href={`/college/${id}/faculty`} className="flex items-center gap-2 group bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:text-primary dark:hover:text-primary px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm font-bold transition-all">
                            {isRtl ? 'عرض الكل' : 'View All'}
                            <span className={`material-symbols-outlined transition-transform ${isRtl ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`}>arrow_forward</span>
                        </a>
                    </div>
                    
                    {filteredFaculty.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {filteredFaculty.map(member => (
                                <FacultyCard key={member.id} member={member} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            {isRtl ? 'لم يتم إضافة أعضاء هيئة تدريس بعد.' : 'No faculty members added yet.'}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
