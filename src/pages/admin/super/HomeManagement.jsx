import React, { useState } from 'react';
import { useGlobalData } from '../../../context/GlobalDataContext';
import { useThemeContext } from '../../../context/ThemeContext';
import FileUploader from '../../../components/common/FileUploader';

export default function HomeManagement() {
    const { homeContent, updateHomeContent } = useGlobalData();
    const { isRtl } = useThemeContext();

    // Local state to track slides array
    const [slides, setSlides] = useState(
        Array.isArray(homeContent.heroSlides) && homeContent.heroSlides.length > 0 
            ? homeContent.heroSlides 
            : [
                {
                    id: Date.now().toString(),
                    image: '',
                    titleEn: homeContent.heroTitleEn || '',
                    titleAr: homeContent.heroTitleAr || '',
                    subtitleEn: homeContent.heroSubtitleEn || '',
                    subtitleAr: homeContent.heroSubtitleAr || '',
                    buttonTextEn: '',
                    buttonTextAr: '',
                    buttonLink: ''
                }
            ]
    );

    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSlideChange = (index, field, value) => {
        const newSlides = [...slides];
        newSlides[index][field] = value;
        setSlides(newSlides);
    };

    const addSlide = () => {
        setSlides([
            ...slides, 
            {
                id: Date.now().toString(),
                image: '',
                titleEn: '', titleAr: '',
                subtitleEn: '', subtitleAr: '',
                buttonTextEn: '', buttonTextAr: '', buttonLink: ''
            }
        ]);
    };

    const removeSlide = (index) => {
        if (slides.length === 1) return; // keep at least one
        const newSlides = [...slides];
        newSlides.splice(index, 1);
        setSlides(newSlides);
    };

    const handlePublish = async () => {
        setIsSaving(true);
        setSaved(false);
        try {
            await updateHomeContent({
                ...homeContent,
                heroSlides: slides
            });
            setIsSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (e) {
            setIsSaving(false);
            alert("Error saving: " + e.message);
        }
    };

    const handleDiscard = () => {
        setSlides(
            Array.isArray(homeContent.heroSlides) && homeContent.heroSlides.length > 0 
                ? homeContent.heroSlides 
                : [
                    {
                        id: Date.now().toString(),
                        image: '',
                        titleEn: homeContent.heroTitleEn || '',
                        titleAr: homeContent.heroTitleAr || '',
                        subtitleEn: homeContent.heroSubtitleEn || '',
                        subtitleAr: homeContent.heroSubtitleAr || '',
                        buttonTextEn: '',
                        buttonTextAr: '',
                        buttonLink: ''
                    }
                ]
        );
    };

    return (
        <div className={`p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in ${isRtl ? 'rtl' : 'ltr'}`}>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <nav className="flex space-x-2 rtl:space-x-reverse text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        <span>{isRtl ? 'الإدارة' : 'Management'}</span>
                        <span>/</span>
                        <span className="text-primary">{isRtl ? 'الصفحة الرئيسية' : 'Home Page'}</span>
                    </nav>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {isRtl ? 'إدارة الشرائح (Slider)' : 'Home Page Slider'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        {isRtl ? 'إدارة محتوى الواجهة الرئيسية للجامعة من صور ونصوص.' : 'Curate the hero slider images and text for the University portal.'}
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <a href="/" target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 px-5 py-2.5 rounded-lg font-bold shadow-sm hover:border-primary/50 hover:text-primary transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                        {isRtl ? 'عرض الموقع' : 'View Portal'}
                    </a>
                    <button onClick={handleDiscard} className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 px-5 py-2.5 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                        {isRtl ? 'إلغاء التغييرات' : 'Discard Changes'}
                    </button>
                    <button onClick={handlePublish} className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-primary/30 hover:brightness-110 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px]">{isSaving ? 'sync' : 'publish'}</span>
                        {isSaving ? (isRtl ? 'يتم الحفظ...' : 'Publishing...') : (isRtl ? 'نشر التحديث' : 'Publish Update')}
                    </button>
                </div>
            </div>

            {/* Success Toast */}
            {saved && (
                <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 rounded-xl px-5 py-4 font-medium text-sm animate-in fade-in slide-in-from-top-2 duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                    {isRtl ? 'تم حفظ التعديلات بنجاح! تم تحديث الصفحة الرئيسية.' : 'Changes saved successfully! The Home page has been updated.'}
                </div>
            )}

            {/* Layout Content */}
            <div className="space-y-8">
                {slides.map((slide, index) => (
                    <div key={slide.id} className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm space-y-6 relative group">
                        
                        {/* Slide Header & Delete */}
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-white/10">
                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] flex items-center justify-center text-white font-bold">
                                    {index + 1}
                                </span>
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{isRtl ? 'شريحة العرض' : 'Slider Slide'}</h3>
                            </div>
                            {slides.length > 1 && (
                                <button 
                                    onClick={() => removeSlide(index)}
                                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                    {isRtl ? 'حذف الشريحة' : 'Remove Slide'}
                                </button>
                            )}
                        </div>
                        
                        {/* Image Upload */}
                        <div className="w-full">
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{isRtl ? 'صورة الشريحة' : 'Slide Image'}</label>
                            <FileUploader 
                                label={isRtl ? 'ارفع صورة بجودة عالية للواجهة' : 'Upload high-quality hero image'}
                                value={slide.image}
                                onChange={(val) => handleSlideChange(index, 'image', val)}
                                type="image"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
                            {/* English Column */}
                            <div className="space-y-4 border-slate-200 rtl:border-l ltr:border-r dark:border-white/10 rtl:pl-8 ltr:pr-8" dir="ltr">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">English Version</h4>
                                <div className="group">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">Hero Title</label>
                                    <input 
                                        value={slide.titleEn}
                                        onChange={(e) => handleSlideChange(index, 'titleEn', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 font-medium text-slate-900 dark:text-white transition-all outline-none" 
                                        type="text" 
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">Hero Description</label>
                                    <textarea 
                                        value={slide.subtitleEn}
                                        onChange={(e) => handleSlideChange(index, 'subtitleEn', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 transition-all outline-none resize-none" 
                                        rows="3"
                                    ></textarea>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="group">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">Button Text</label>
                                        <input 
                                            value={slide.buttonTextEn}
                                            onChange={(e) => handleSlideChange(index, 'buttonTextEn', e.target.value)}
                                            placeholder="e.g. Explore Programs"
                                            className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm text-slate-900 dark:text-white transition-all outline-none" 
                                            type="text" 
                                        />
                                    </div>
                                    <div className="group">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">Button Link</label>
                                        <input 
                                            value={slide.buttonLink}
                                            onChange={(e) => handleSlideChange(index, 'buttonLink', e.target.value)}
                                            placeholder="e.g. /colleges"
                                            className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm text-slate-900 dark:text-white transition-all outline-none" 
                                            type="text" 
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Arabic Column */}
                            <div className="space-y-4" dir="rtl">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">النسخة العربية</h4>
                                <div className="group">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">العنوان الرئيسي</label>
                                    <input 
                                        value={slide.titleAr}
                                        onChange={(e) => handleSlideChange(index, 'titleAr', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 font-medium text-slate-900 dark:text-white transition-all outline-none" 
                                        type="text" 
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">الوصف</label>
                                    <textarea 
                                        value={slide.subtitleAr}
                                        onChange={(e) => handleSlideChange(index, 'subtitleAr', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 transition-all outline-none resize-none" 
                                        rows="3"
                                    ></textarea>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-primary">نص الزر</label>
                                    <input 
                                        value={slide.buttonTextAr}
                                        onChange={(e) => handleSlideChange(index, 'buttonTextAr', e.target.value)}
                                        placeholder="مثال: اكتشف البرامج"
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm text-slate-900 dark:text-white transition-all outline-none" 
                                        type="text" 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Add New Slide Button */}
                <button 
                    onClick={addSlide}
                    className="w-full py-6 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors bg-white/50 dark:bg-slate-800/20 hover:bg-primary/5"
                >
                    <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
                    <span className="font-bold">{isRtl ? 'إضافة شريحة جديدة' : 'Add New Slide'}</span>
                </button>
            </div>
            
            {/* Live Preview context */}
            <div className="border border-slate-200 dark:border-white/5 rounded-2xl p-6 bg-slate-50 dark:bg-gray-800/50">
                <div className="flex items-center space-x-3 rtl:space-x-reverse text-blue-600 dark:text-blue-400">
                    <span className="material-symbols-outlined">visibility</span>
                    <p className="text-sm font-bold">{isRtl ? 'معاينة التحديثات :' : 'Live Preview Context:'}</p>
                    <p className="text-sm">{isRtl ? 'انتقل إلى الصفحة الرئيسية خارج لوحة التحكم لرؤية التغييرات المباشرة باللغتين.' : 'Navigate to the global Home page outside the dashboard to see your published changes instantly reflected in both languages.'}</p>
                </div>
            </div>

        </div>
    );
}
