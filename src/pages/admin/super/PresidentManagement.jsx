import React, { useState, useEffect } from 'react';
import { useGlobalData } from '../../../context/GlobalDataContext';
import { useThemeContext } from '../../../context/ThemeContext';
import FileUploader from '../../../components/common/FileUploader';

export default function PresidentManagement() {
    const { president, updatePresident, vicePresidents, updateVicePresidents } = useGlobalData();
    const { isRtl } = useThemeContext();

    const [formData, setFormData] = useState({
        nameEn: president?.nameEn || '',
        nameAr: president?.nameAr || '',
        titleEn: president?.titleEn || '',
        titleAr: president?.titleAr || '',
        messageEn: president?.messageEn || '',
        messageAr: president?.messageAr || '',
        image: president?.image || ''
    });

    const defaultVicePresidents = [
        { id: '1', nameEn: 'Khamis Mohamed Khamis', nameAr: 'خميس محمد خميس', titleEn: 'Vice President for Education and Student Affairs and Dean of the Faculty of Education', titleAr: 'نائب رئيس الجامعه لشئون التعليم والطلاب وعميد كليه التربيه', image: '' },
        { id: '2', nameEn: 'Dr. Ahmed Nower', nameAr: 'د أحمد نوير', titleEn: 'Vice President for Postgraduate Studies and Research and Dean of the Faculty of Biotechnology', titleAr: 'نائب رئيس الجامعة لشئون الدراسات العليا والبحوث وعميد كلية التكنولوجيا الحيوية', image: '' },
        { id: '3', nameEn: 'Dr. Mohamed Abdel-Khaleq', nameAr: 'د محمد عبد الخالق', titleEn: 'Dean of the Faculty of Pharmacy and Vice President for Community Service and Environmental Development', titleAr: 'عميد كلية الصيدلة و نائب رئيس الجامعه قطاع شئون خدمه المجتمعه وتنميه البيئه', image: '' }
    ];

    const [vpData, setVpData] = useState(
        (vicePresidents && vicePresidents.length > 0) ? vicePresidents : defaultVicePresidents
    );

    useEffect(() => {
        if (president && Object.keys(president).length > 0) {
            setFormData({
                nameEn: president.nameEn || '',
                nameAr: president.nameAr || '',
                titleEn: president.titleEn || '',
                titleAr: president.titleAr || '',
                messageEn: president.messageEn || '',
                messageAr: president.messageAr || '',
                image: president.image || ''
            });
        }
        if (vicePresidents && vicePresidents.length > 0) {
            setVpData(vicePresidents);
        } else {
            setVpData(defaultVicePresidents);
        }
    }, [president, vicePresidents]);

    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePublish = () => {
        setIsSaving(true);
        updatePresident(formData);
        updateVicePresidents(vpData);
        setTimeout(() => setIsSaving(false), 800);
    };

    const handleDiscard = () => {
        setFormData({
            nameEn: president?.nameEn || '',
            nameAr: president?.nameAr || '',
            titleEn: president?.titleEn || '',
            titleAr: president?.titleAr || '',
            messageEn: president?.messageEn || '',
            messageAr: president?.messageAr || '',
            image: president?.image || ''
        });
        if (vicePresidents && vicePresidents.length > 0) {
            setVpData(vicePresidents);
        } else {
            setVpData(defaultVicePresidents);
        }
    };

    const handleVpChange = (index, field, value) => {
        const newData = [...vpData];
        newData[index][field] = value;
        setVpData(newData);
    };

    const addVp = () => {
        setVpData([...vpData, { id: Date.now().toString(), nameEn: '', nameAr: '', titleEn: '', titleAr: '', image: '' }]);
    };

    const removeVp = (index) => {
        const newData = [...vpData];
        newData.splice(index, 1);
        setVpData(newData);
    };

    return (
        <div className={`p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in ${isRtl ? 'rtl' : 'ltr'}`}>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {isRtl ? 'قسم رئيس الجامعة' : 'President Section Management'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        {isRtl ? 'تحديث كلمة وبيانات رئيس الجامعة.' : 'Update the university president\'s message and details.'}
                    </p>
                </div>
                <div className="flex space-x-4 rtl:space-x-reverse">
                    <button onClick={handleDiscard} className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 px-6 py-2.5 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                        {isRtl ? 'إلغاء التغييرات' : 'Discard Changes'}
                    </button>
                    <button onClick={handlePublish} className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-primary/30 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px]">{isSaving ? 'sync' : 'publish'}</span>
                        {isSaving ? (isRtl ? 'يتم الحفظ...' : 'Publishing...') : (isRtl ? 'نشر التحديث' : 'Publish Update')}
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* English Column */}
                    <div className="space-y-4 border-slate-200 rtl:border-l ltr:border-r dark:border-white/10 rtl:pl-8 ltr:pr-8" dir="ltr">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">English Version</h4>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Name</label>
                            <input name="nameEn" value={formData.nameEn} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Title</label>
                            <input name="titleEn" value={formData.titleEn} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                            <textarea name="messageEn" value={formData.messageEn} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary min-h-[150px] dark:text-white" />
                        </div>
                    </div>

                    {/* Arabic Column */}
                    <div className="space-y-4" dir="rtl">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">النسخة العربية</h4>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-right">الاسم</label>
                            <input name="nameAr" value={formData.nameAr} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-right">المسمى الوظيفي</label>
                            <input name="titleAr" value={formData.titleAr} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-right">رسالة الرئيس</label>
                            <textarea name="messageAr" value={formData.messageAr} onChange={handleChange} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary min-h-[150px] dark:text-white" />
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Media</h4>
                        <div>
                            <FileUploader 
                                label={isRtl ? 'الصورة الشخصية' : 'Portrait Image'}
                                value={formData.image}
                                onChange={val => setFormData({...formData, image: val})}
                                type="image"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vice Presidents Section */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm mt-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {isRtl ? 'نواب رئيس الجامعة' : 'Vice Presidents'}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {isRtl ? 'إدارة بيانات نواب رئيس الجامعة' : 'Manage Vice Presidents details'}
                        </p>
                    </div>
                    <button onClick={addVp} className="bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        {isRtl ? 'إضافة نائب' : 'Add VP'}
                    </button>
                </div>

                <div className="space-y-8">
                    {vpData.map((vp, index) => (
                        <div key={vp.id || index} className="p-6 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/50 relative">
                            <button onClick={() => removeVp(index)} className="absolute top-4 right-4 rtl:left-4 rtl:right-auto text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 p-2 rounded-full transition-colors flex items-center justify-center">
                                <span className="material-symbols-outlined">delete</span>
                            </button>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6 mt-4">
                                {/* English Column */}
                                <div className="space-y-4 border-slate-200 rtl:border-l ltr:border-r dark:border-white/10 rtl:pl-8 ltr:pr-8" dir="ltr">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">English Version</h4>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Name</label>
                                        <input value={vp.nameEn} onChange={(e) => handleVpChange(index, 'nameEn', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Title</label>
                                        <input value={vp.titleEn} onChange={(e) => handleVpChange(index, 'titleEn', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                                    </div>
                                </div>

                                {/* Arabic Column */}
                                <div className="space-y-4" dir="rtl">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">النسخة العربية</h4>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-right">الاسم</label>
                                        <input value={vp.nameAr} onChange={(e) => handleVpChange(index, 'nameAr', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 text-right">المسمى الوظيفي</label>
                                        <input value={vp.titleAr} onChange={(e) => handleVpChange(index, 'titleAr', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 outline-none focus:border-primary dark:text-white" />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="border-t border-slate-200 dark:border-white/10 pt-6">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Media</h4>
                                <div>
                                    <FileUploader 
                                        label={isRtl ? 'الصورة الشخصية' : 'Portrait Image'}
                                        value={vp.image}
                                        onChange={val => handleVpChange(index, 'image', val)}
                                        type="image"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {vpData.length === 0 && (
                        <div className="text-center py-12 bg-slate-50 dark:bg-white/5 rounded-xl border border-dashed border-slate-300 dark:border-white/20">
                            <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">person_off</span>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">
                                {isRtl ? 'لا يوجد نواب مضافين. أضف نائباً للبدء.' : 'No Vice Presidents added. Add one to start.'}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
