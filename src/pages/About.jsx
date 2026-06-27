import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { useGlobalData } from '../context/GlobalDataContext';
import presidentFallbackImage from '../assets/head_UNIVERSITY.png';

export default function About() {
    const { isRtl } = useThemeContext();
    const { president, vicePresidents } = useGlobalData();

    // Default VPs if empty
    const vpList = (vicePresidents && vicePresidents.length > 0) ? vicePresidents : [
        { id: '1', nameEn: 'Khamis Mohamed Khamis', nameAr: 'خميس محمد خميس', titleEn: 'Vice President for Education and Student Affairs and Dean of the Faculty of Education', titleAr: 'نائب رئيس الجامعه لشئون التعليم والطلاب وعميد كليه التربيه', image: '' },
        { id: '2', nameEn: 'Dr. Ahmed Nower', nameAr: 'د أحمد نوير', titleEn: 'Vice President for Postgraduate Studies and Research and Dean of the Faculty of Biotechnology', titleAr: 'نائب رئيس الجامعة لشئون الدراسات العليا والبحوث وعميد كلية التكنولوجيا الحيوية', image: '' },
        { id: '3', nameEn: 'Dr. Mohamed Abdel-Khaleq', nameAr: 'د محمد عبد الخالق', titleEn: 'Dean of the Faculty of Pharmacy and Vice President for Community Service and Environmental Development', titleAr: 'عميد كلية الصيدلة و نائب رئيس الجامعه قطاع شئون خدمه المجتمعه وتنميه البيئه', image: '' }
    ];

    return (
        <div className="flex flex-col w-full min-h-screen text-slate-900 dark:text-slate-100">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-slate-950">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity"
                    alt={isRtl ? "مبنى تاريخي للجامعة" : "Majestic university campus landmark building with clock tower"}
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB2M4FUo4iXqhMYU6hj_mHlYkV33Jg0DdJUw1LSJ9W8VpDQN_RscmdG0EsVPGPlJPkoO6cemFCWyAztP8K2MTRSczWiNBZNGmTqEbvFgPNYriumkRijOYpOwhfA2gnJ3cJ8gz3-uXy9rfImXRn7IvnmczyJ3cvK92W1tGsmxyprTdoIo82QXfbgyyFWTxEnMabi0VPvYy7NlkugK5MPXeAS0Zn1dULuGsHNRQ7riyYPzWe_00dxqYzrGWI0mXFbSqFLCgkauYCpHOdM")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>

                <div className="relative z-10 text-center px-6 max-w-4xl mt-20">
                    <h1 className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tight">
                        {isRtl ? 'تراثنا' : 'Our Heritage'}
                    </h1>
                    <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
                        {isRtl ? 'إرث من التميز والابتكار والقيادة في التعليم منذ عام 2013.' : 'A legacy of excellence, innovation, and leadership in education since 2013.'}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
                {/* President's Message */}
                <section>
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <div className="flex-1">
                            <div className="inline-block px-5 py-2 bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest rounded-full mb-8">
                                {isRtl ? 'القيادة' : 'Leadership'}
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tight">
                                {isRtl ? 'رسالة رئيس الجامعة' : "President's Message"}
                            </h2>
                            <div className="space-y-6 text-slate-600 dark:text-slate-400 font-medium leading-relaxed text-lg">
                                {(() => {
                                    const message = isRtl ? president?.messageAr : president?.messageEn;
                                    if (!message) {
                                        return (
                                            <>
                                                <p>{isRtl ? "مرحباً بكم في جامعة السادات الذكية. بينما نتطلع إلى المستقبل، يظل التزامنا ثابتاً: تعزيز بيئة يلتقي فيها الابتكار بالتقاليد." : "Welcome to Sadat Smart University. As we look towards the future, our commitment remains steadfast: to foster an environment where innovation meets tradition."}</p>
                                                <p>{isRtl ? "نحن نؤمن بقوة 'التعليم الذكي'—استخدام التكنولوجيا لتعزيز الإمكانات البشرية بدلاً من استبدالها." : "We believe in the power of 'Smart Education'—leveraging technology to enhance human potential rather than replace it."}</p>
                                            </>
                                        );
                                    }
                                    return message.split('\n').filter(p => p.trim()).map((p, idx) => <p key={idx}>{p}</p>);
                                })()}
                                <div className={`pt-6 pb-2 ${isRtl ? 'border-r-4 pr-6' : 'border-l-4 pl-6'} border-primary`}>
                                    <p className="italic text-slate-900 dark:text-white font-bold text-xl leading-snug">
                                        {isRtl
                                            ? '"هدفنا ليس فقط تخريج طلاب، بل استلهام رؤى الذين سيشكلون القرن القادم."'
                                            : '"Our goal is not just to produce graduates, but to inspire visionaries who will shape the next century."'}
                                    </p>
                                </div>
                                <div className="pt-8 flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary flex items-center justify-center overflow-hidden">
                                        <img src={president?.image || presidentFallbackImage} alt="President Avatar" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white">
                                            {isRtl ? president?.nameAr : president?.nameEn}
                                        </p>
                                        <p className="text-sm text-primary font-bold uppercase tracking-wider mt-1">
                                            {isRtl ? president?.titleAr : president?.titleEn}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 w-full lg:w-5/12">
                            <div className="relative pb-6 pr-6">
                                <div className="absolute top-6 left-6 w-full h-full border-2 border-primary/20 rounded-3xl -z-10 bg-slate-50 dark:bg-slate-900"></div>
                                <img
                                    className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
                                    loading="lazy"
                                    alt={isRtl ? "صورة لرئيس الجامعة" : "Portrait of the University President"}
                                    src={president?.image || presidentFallbackImage}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Vice Presidents Section */}
                    <div className="mt-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isRtl ? 'نواب رئيس الجامعة' : 'Vice Presidents'}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 mt-4 text-lg max-w-2xl mx-auto">
                                {isRtl ? 'قيادات متميزة تساهم في تطوير الجامعة وتحقيق رؤيتها.' : 'Distinguished leaders contributing to the university\'s development and vision.'}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {vpList.map((vp, index) => (
                                <div key={vp.id || index} className="group flex flex-col rounded-[2.5rem] overflow-hidden bg-white dark:bg-slate-950 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 dark:border-slate-800">
                                    <div className="w-full h-80 relative overflow-hidden bg-slate-100 dark:bg-slate-900">
                                        <img 
                                            src={vp.image || presidentFallbackImage} 
                                            alt={isRtl ? vp.nameAr : vp.nameEn} 
                                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    </div>
                                    <div className="p-8 relative flex-1 flex flex-col bg-white dark:bg-slate-950">
                                        <div className="absolute top-0 right-8 rtl:left-8 rtl:right-auto -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-primary to-amber-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/40 transform group-hover:-translate-y-2 group-hover:rotate-6 transition-all duration-300 border-4 border-white dark:border-slate-950 z-10">
                                            <span className="material-symbols-outlined text-2xl">workspace_premium</span>
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-4 pr-12 rtl:pr-0 rtl:pl-12">
                                            {isRtl ? vp.nameAr : vp.nameEn}
                                        </h4>
                                        <div className="w-12 h-1 bg-primary/20 dark:bg-primary/10 rounded-full mb-4">
                                            <div className="w-1/2 h-full bg-primary rounded-full transition-all duration-500 group-hover:w-full"></div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 font-bold text-sm leading-relaxed mt-auto">
                                            {isRtl ? vp.titleAr : vp.titleEn}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Vision & Mission */}
                <section className="bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] p-12 lg:p-24 border border-slate-100 dark:border-slate-800">
                    <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
                        <div className="space-y-8">
                            <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-2xl mb-8 border border-primary/20">
                                <span className="material-symbols-outlined text-primary text-3xl">visibility</span>
                            </div>
                            <h3 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{isRtl ? 'رؤيتنا' : 'Our Vision'}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                                {isRtl
                                    ? 'أن نكون رائدًا عالميًا في التعليم الذكي، من خلال تعزيز الابتكار والتنمية المستدامة عبر مقاربة تعتمد على التكنولوجيا الرقمية أولاً وتمكين كل طالب من الوصول إلى أقصى إمكاناته.'
                                    : 'To be a global vanguard in smart education, fostering innovation and sustainable development through a digital-first approach that empowers every student to reach their absolute maximum potential.'}
                            </p>
                        </div>
                        <div className="space-y-8">
                            <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-2xl mb-8 border border-primary/20">
                                <span className="material-symbols-outlined text-primary text-3xl">track_changes</span>
                            </div>
                            <h3 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{isRtl ? 'رسالتنا' : 'Our Mission'}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                                {isRtl
                                    ? 'توفير تعليم عالي الجودة وبحث يخدم المجتمع. نسعى لدمج التكنولوجيا مع التعلم المتمحور حول الإنسان لإنشاء قوة عاملة عالمية مرنة وقابلة للتكيف.'
                                    : 'To provide high-quality education and research that serves the community. We strive to integrate technology with human-centric learning to create a resilient and adaptive global workforce.'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="text-center">
                    <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">{isRtl ? 'قيمنا الأساسية' : 'Our Core Values'}</h2>
                    <p className="text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto mb-20 text-lg">
                        {isRtl ? 'المبادئ التي توجه مجتمعنا كل يوم، وتشكل مستقبلنا.' : 'The principles that guide our community every day, molding our collective future.'}
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-slate-950 p-12 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-8 border border-slate-100 dark:border-slate-800">
                                <span className="material-symbols-outlined text-primary text-4xl">verified_user</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{isRtl ? 'النزاهة' : 'Integrity'}</h4>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                {isRtl ? 'نحن نلتزم بأعلى المعايير الأخلاقية في البحث والتدريس والمشاركة.' : 'We uphold the highest ethical standards in research, teaching, and community engagement.'}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-950 p-12 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-8 border border-slate-100 dark:border-slate-800">
                                <span className="material-symbols-outlined text-primary text-4xl">lightbulb</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{isRtl ? 'الابتكار' : 'Innovation'}</h4>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                {isRtl ? 'نشجع التفكير الإبداعي لحل التحديات المعقدة في عالمنا الحديث بالتقنية.' : 'We embrace change and encourage creative thinking to solve complex challenges through technology.'}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-950 p-12 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-8 border border-slate-100 dark:border-slate-800">
                                <span className="material-symbols-outlined text-primary text-4xl">groups</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{isRtl ? 'الشمولية' : 'Inclusion'}</h4>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                {isRtl ? 'نحتفي بالتنوع ونضمن أن حرمنا الجامعي مساحة ترحيبية لجميع الثقافات.' : 'We celebrate diversity and ensure that our campus remains a welcoming space for all cultures.'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* History Timeline */}
                <section>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">{isRtl ? 'رحلتنا' : 'Our Journey'}</h2>
                        <p className="text-slate-600 dark:text-slate-400 mt-6 text-lg font-medium mx-auto max-w-2xl">
                            {isRtl ? 'المعالم الرئيسية في تاريخ التميز لدينا.' : 'Key milestones marking our institutional path of historic excellence.'}
                        </p>
                    </div>

                    <div className="relative space-y-16">
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 hidden md:block z-0"></div>

                        {/* Timeline Items */}
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'} text-center md:block`}>
                                <h5 className="text-3xl font-black text-primary mb-2">2013</h5>
                                <p className="text-slate-900 dark:text-white font-bold text-lg">{isRtl ? 'تأسيس معهد السادات' : 'Foundation of Sadat Institute'}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-950 border-4 border-primary shadow-lg shadow-primary/20 shrink-0"></div>
                            <div className={`md:w-5/12 ${isRtl ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} text-center md:block`}>
                                <div className="md:hidden text-primary font-black text-2xl mb-2">2013</div>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                    {isRtl ? 'تأسس كمعهد فني يركز على الهندسة والعلوم التطبيقية لخدمة الصناعة المحلية.' : 'Founded as a technical institute focusing on engineering and applied sciences to serve the local industry.'}
                                </p>
                            </div>
                        </div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'} text-center md:block order-last md:order-first`}>
                                <div className="md:hidden text-primary font-black text-2xl mb-2">2013</div>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                    {isRtl ? 'حصلت المؤسسة على وضع جامعة كامل من وزارة التعليم العالي، مع التوسع في الأعمال.' : 'The institution received full university status from the Ministry of Higher Education, expanding rapidly.'}
                                </p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-950 border-4 border-primary shadow-lg shadow-primary/20 shrink-0 order-2"></div>
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'} text-center md:block order-first md:order-last`}>
                                <h5 className="text-3xl font-black text-primary mb-2 hidden md:block">2013</h5>
                                <p className="text-slate-900 dark:text-white font-bold text-lg">{isRtl ? 'منح ميثاق الجامعة' : 'University Charter Granted'}</p>
                            </div>
                        </div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'} text-center md:block`}>
                                <h5 className="text-3xl font-black text-primary mb-2 hidden md:block">2020</h5>
                                <p className="text-slate-900 dark:text-white font-bold text-lg">{isRtl ? 'تحول الحرم الجامعي الذكي' : 'Smart Campus Transformation'}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-950 border-4 border-primary shadow-lg shadow-primary/20 shrink-0"></div>
                            <div className={`md:w-5/12 ${isRtl ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} text-center md:block`}>
                                <div className="md:hidden text-primary font-black text-2xl mb-2">2020</div>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                    {isRtl ? 'إطلاق مبادرة "التعليم الذكي"، ودمج الذكاء الاصطناعي في المناهج الأكاديمية.' : 'Inception of the "Smart Education" initiative, integrating AI and cloud computing curriculums.'}
                                </p>
                            </div>
                        </div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'} text-center md:block order-last md:order-first`}>
                                <div className="md:hidden text-primary font-black text-2xl mb-2">{isRtl ? 'الحاضر' : 'Present'}</div>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                    {isRtl ? 'تصنف الآن كأفضل جامعة ذكية في المنطقة، تستضيف آلاف الطلاب من حول العالم.' : 'Now consistently ranked as the top innovation university in the region by major metrics.'}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(201,162,39,0.5)] shrink-0 order-2 z-20 -my-1">
                                <div className="w-4 h-4 rounded-full bg-white animate-pulse"></div>
                            </div>
                            <div className={`md:w-5/12 ${isRtl ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'} text-center md:block order-first md:order-last`}>
                                <h5 className="text-3xl font-black text-primary mb-2 hidden md:block">{isRtl ? 'الحاضر' : 'Present'}</h5>
                                <p className="text-slate-900 dark:text-white font-bold text-lg">{isRtl ? 'ريادة الحدود الرقمية' : 'Leading the Digital Frontier'}</p>
                            </div>
                        </div>

                    </div>
                </section>
            </div>
        </div>
    );
}
