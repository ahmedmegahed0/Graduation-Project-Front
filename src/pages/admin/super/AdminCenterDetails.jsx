import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../../context/ThemeContext';
import { useGlobalData } from '../../../context/GlobalDataContext';

export default function AdminCenterDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isRtl } = useThemeContext();
    const { centers, toggleCenterStatus, deleteCenter, updateCenter } = useGlobalData();

    const center = (centers || []).find(c => c.id === id);

    const [isEditing, setIsEditing] = useState(false);

    const hasStats = isEditing || (center?.stats && (Number(center.stats.members) > 0 || Number(center.stats.courses) > 0 || Number(center.stats.rating) > 0));
    const hasVision = isEditing || !!center?.visionAr?.trim() || !!center?.visionEn?.trim() || !!center?.vision?.trim();
    const hasMission = isEditing || !!center?.missionAr?.trim() || !!center?.missionEn?.trim() || !!center?.mission?.trim();
    const hasServices = isEditing || (center?.servicesAr && center.servicesAr.length > 0) || (center?.servicesEn && center.servicesEn.length > 0) || (center?.services && center.services.length > 0);
    const hasContact = isEditing || (center?.contact && (center.contact.phone?.trim() || center.contact.email?.trim() || center.contact.location?.trim())) || center?.officialUrl?.trim();

    const [formData, setFormData] = useState({
        nameAr: '', category: '', descriptionAr: '', descriptionEn: '', image: '',
        visionAr: '', visionEn: '', missionAr: '', missionEn: '', 
        servicesAr: '', servicesEn: '', officialUrl: '',
        contact: { phone: '', email: '', location: '' },
        stats: { members: 0, courses: 0, rating: 0 }
    });

    useEffect(() => {
        if (center) {
            setFormData({
                nameAr: center.nameAr || '',
                category: center.category || '',
                descriptionAr: center.descriptionAr || '',
                descriptionEn: center.descriptionEn || '',
                image: center.image || '',
                visionAr: center.visionAr || center.vision || '',
                visionEn: center.visionEn || '',
                missionAr: center.missionAr || center.mission || '',
                missionEn: center.missionEn || '',
                officialUrl: center.officialUrl || '',
                servicesAr: center.servicesAr ? center.servicesAr.join('\n') : (center.services ? center.services.join('\n') : ''),
                servicesEn: center.servicesEn ? center.servicesEn.join('\n') : '',
                contact: {
                    phone: center.contact?.phone || '',
                    email: center.contact?.email || '',
                    location: center.contact?.location || ''
                },
                stats: {
                    members: center.stats?.members || 0,
                    courses: center.stats?.courses || 0,
                    rating: center.stats?.rating || 0
                }
            });
        }
    }, [center]);

    if (!center) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh]">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                <p className="text-lg font-medium text-slate-500">{isRtl ? 'المركز غير موجود' : 'Center Not Found'}</p>
                <button 
                    onClick={() => navigate('/dashboard/super-admin/centers')}
                    className="mt-6 px-6 py-2 bg-primary text-slate-900 font-bold rounded-lg"
                >
                    {isRtl ? 'العودة للمراكز' : 'Back to Centers'}
                </button>
            </div>
        );
    }

    const handleDelete = () => {
        if (window.confirm(isRtl ? 'هل أنت متأكد من حذف هذا المركز نهائياً؟' : 'Are you sure you want to permanently delete this center?')) {
            deleteCenter(center.id);
            navigate('/dashboard/super-admin/centers');
        }
    };

    const handleSave = () => {
        const updatedCenter = {
            ...center,
            ...formData,
            servicesAr: formData.servicesAr.split('\n').map(s => s.trim()).filter(s => s),
            servicesEn: formData.servicesEn.split('\n').map(s => s.trim()).filter(s => s),
            officialUrl: formData.officialUrl,
            contact: formData.contact,
            stats: {
                members: Number(formData.stats.members),
                courses: Number(formData.stats.courses),
                rating: Number(formData.stats.rating)
            }
        };
        updateCenter(center.id, updatedCenter);
        setIsEditing(false);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-6 fade-in">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate('/dashboard/super-admin/centers')}
                        className={`p-2 bg-slate-100 dark:bg-white/5 rounded-lg text-slate-500 hover:text-primary transition-colors flex items-center ${isRtl ? '' : 'rotate-180'}`}
                    >
                        <span className="material-symbols-outlined text-xl">{isRtl ? 'arrow_forward' : 'arrow_forward'}</span>
                    </button>
                    <div>
                        {isEditing ? (
                            <input
                                type="text"
                                className="text-xl md:text-2xl font-bold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 outline-none w-full"
                                value={formData.nameAr}
                                onChange={(e) => setFormData({...formData, nameAr: e.target.value})}
                            />
                        ) : (
                            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                                {center.nameAr}
                                <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${center.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {center.status === 'active' ? (isRtl ? 'نشط' : 'Active') : (isRtl ? 'غير نشط' : 'Inactive')}
                                </span>
                            </h2>
                        )}
                        <div className="flex items-center gap-2 mt-2 text-sm">
                            <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                                {isRtl ? 'فئة' : 'Category'} :
                            </span>
                            {isEditing ? (
                                <input
                                    type="text"
                                    className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5 text-xs font-bold outline-none"
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                />
                            ) : (
                                <span className="text-primary font-bold text-xs">{center.category}</span>
                            )}
                        </div>
                    </div>
                </div>
                
                <div className={`flex items-center gap-2 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    {isEditing ? (
                        <>
                            <button 
                                onClick={() => setIsEditing(false)}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition-all"
                            >
                                <span className="material-symbols-outlined text-sm">close</span>
                                {isRtl ? 'إلغاء' : 'Cancel'}
                            </button>
                            <button 
                                onClick={handleSave}
                                className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-slate-900 rounded-lg text-xs font-bold transition-all shadow-lg shadow-primary/20"
                            >
                                <span className="material-symbols-outlined text-sm">save</span>
                                {isRtl ? 'حفظ التغييرات' : 'Save Changes'}
                            </button>
                        </>
                    ) : (
                        <>
                            {center.officialUrl && (
                                <a 
                                    href={center.officialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold transition-all border border-blue-200 dark:border-blue-500/20"
                                >
                                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    {isRtl ? 'زيارة الموقع الرسمي' : 'Visit Official Website'}
                                </a>
                            )}
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition-all"
                            >
                                <span className="material-symbols-outlined text-sm">edit</span>
                                {isRtl ? 'تعديل البيانات' : 'Edit Info'}
                            </button>
                            <button 
                                onClick={() => toggleCenterStatus(center.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                                    center.status === 'active' 
                                    ? 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20' 
                                    : 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20'
                                }`}
                            >
                                <span className="material-symbols-outlined text-sm">{center.status === 'active' ? 'pause' : 'play_arrow'}</span>
                                {center.status === 'active' ? (isRtl ? 'تعطيل' : 'Suspend') : (isRtl ? 'تفعيل' : 'Activate')}
                            </button>
                            <button 
                                onClick={handleDelete}
                                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg text-xs font-bold transition-all"
                            >
                                <span className="material-symbols-outlined text-sm">delete</span>
                                {isRtl ? 'حذف المركز' : 'Delete'}
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Image & Description */}
                    <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm">
                        <div className="h-64 sm:h-80 relative w-full border-b border-slate-200 dark:border-white/5">
                            {isEditing ? (
                                <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-6">
                                    <div className="w-full max-w-lg bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl">
                                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                                            {isRtl ? 'رفع صورة جديدة' : 'Upload New Image'}
                                        </label>
                                        <div className="flex flex-col gap-4">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                                            />
                                            {formData.image && (
                                                <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10">
                                                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <img 
                                        src={center.image || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f'} 
                                        alt={center.nameAr} 
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                    <div className="absolute bottom-6 px-6 w-full">
                                        <h3 className="text-white text-2xl font-bold">{isRtl ? 'نظرة عامة' : 'Overview'}</h3>
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="p-6">
                            {isEditing ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                                            {isRtl ? 'الوصف (عربي)' : 'Description (AR)'}
                                        </label>
                                        <textarea
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[100px] resize-y"
                                            value={formData.descriptionAr}
                                            onChange={(e) => setFormData({...formData, descriptionAr: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                                            {isRtl ? 'الوصف (إنجليزي)' : 'Description (EN)'}
                                        </label>
                                        <textarea
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[100px] resize-y"
                                            value={formData.descriptionEn}
                                            onChange={(e) => setFormData({...formData, descriptionEn: e.target.value})}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                    {isRtl ? center.descriptionAr : (center.descriptionEn || center.descriptionAr)}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Vision & Mission */}
                    {(hasVision || hasMission) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {hasVision && (
                                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm relative overflow-hidden">
                                    <div className="absolute -right-4 -top-4 text-slate-100 dark:text-white/5 opacity-50 pointer-events-none">
                                        <span className="material-symbols-outlined text-9xl">visibility</span>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="h-10 w-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
                                                <span className="material-symbols-outlined">lightbulb</span>
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{isRtl ? 'الرؤية' : 'Vision'}</h3>
                                        </div>
                                        {isEditing ? (
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">{isRtl ? 'الرؤية (عربي)' : 'Vision (AR)'}</label>
                                                    <textarea
                                                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[80px] resize-y"
                                                        value={formData.visionAr}
                                                        onChange={(e) => setFormData({...formData, visionAr: e.target.value})}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">{isRtl ? 'الرؤية (إنجليزي)' : 'Vision (EN)'}</label>
                                                    <textarea
                                                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[80px] resize-y"
                                                        value={formData.visionEn}
                                                        onChange={(e) => setFormData({...formData, visionEn: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {isRtl ? center.visionAr : center.visionEn}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                            {hasMission && (
                                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm relative overflow-hidden">
                                    <div className="absolute -right-4 -top-4 text-slate-100 dark:text-white/5 opacity-50 pointer-events-none">
                                        <span className="material-symbols-outlined text-9xl">flag</span>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center">
                                                <span className="material-symbols-outlined">track_changes</span>
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{isRtl ? 'الرسالة' : 'Mission'}</h3>
                                        </div>
                                        {isEditing ? (
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">{isRtl ? 'الرسالة (عربي)' : 'Mission (AR)'}</label>
                                                    <textarea
                                                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[80px] resize-y"
                                                        value={formData.missionAr}
                                                        onChange={(e) => setFormData({...formData, missionAr: e.target.value})}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">{isRtl ? 'الرسالة (إنجليزي)' : 'Mission (EN)'}</label>
                                                    <textarea
                                                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[80px] resize-y"
                                                        value={formData.missionEn}
                                                        onChange={(e) => setFormData({...formData, missionEn: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {isRtl ? center.missionAr : center.missionEn}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Services */}
                    {hasServices && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{isRtl ? 'الخدمات المقدمة' : 'Services Offered'}</h3>
                            </div>
                            {isEditing ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 mb-2">
                                            {isRtl ? 'الخدمات (عربي) - كل خدمة في سطر' : 'Services (AR) - One per line'}
                                        </label>
                                        <textarea
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[150px] resize-y"
                                            value={formData.servicesAr}
                                            onChange={(e) => setFormData({...formData, servicesAr: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 mb-2">
                                            {isRtl ? 'الخدمات (إنجليزي) - كل خدمة في سطر' : 'Services (EN) - One per line'}
                                        </label>
                                        <textarea
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary text-slate-900 dark:text-white min-h-[150px] resize-y"
                                            value={formData.servicesEn}
                                            onChange={(e) => setFormData({...formData, servicesEn: e.target.value})}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {(isRtl ? center.servicesAr : center.servicesEn)?.map((service, index) => (
                                        <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-white/5">
                                            <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                    {/* Quick Stats */}
                    {hasStats && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-primary">analytics</span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{isRtl ? 'إحصائيات سريعة' : 'Quick Stats'}</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-white/5">
                                    <span className="text-sm text-slate-500 font-medium">{isRtl ? 'عدد المستفيدين' : 'Beneficiaries'}</span>
                                    {isEditing ? (
                                        <input 
                                            type="number" 
                                            className="w-20 text-right bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-sm font-bold text-slate-900 dark:text-white"
                                            value={formData.stats.members}
                                            onChange={(e) => setFormData({...formData, stats: {...formData.stats, members: e.target.value}})}
                                        />
                                    ) : (
                                        <span className="text-base font-bold text-slate-900 dark:text-white">{center.stats?.members || '0'}</span>
                                    )}
                                </div>
                                <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-white/5">
                                    <span className="text-sm text-slate-500 font-medium">{isRtl ? 'البرامج/الدورات' : 'Programs'}</span>
                                    {isEditing ? (
                                        <input 
                                            type="number" 
                                            className="w-20 text-right bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-sm font-bold text-slate-900 dark:text-white"
                                            value={formData.stats.courses}
                                            onChange={(e) => setFormData({...formData, stats: {...formData.stats, courses: e.target.value}})}
                                        />
                                    ) : (
                                        <span className="text-base font-bold text-slate-900 dark:text-white">{center.stats?.courses || '0'}</span>
                                    )}
                                </div>
                                <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-white/5">
                                    <span className="text-sm text-slate-500 font-medium">{isRtl ? 'التقييم العام' : 'Overall Rating'}</span>
                                    <div className="flex items-center gap-1 text-amber-500">
                                        {isEditing ? (
                                            <input 
                                                type="number" step="0.1" max="5" min="0"
                                                className="w-16 text-right bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-sm font-bold text-slate-900 dark:text-white"
                                                value={formData.stats.rating}
                                                onChange={(e) => setFormData({...formData, stats: {...formData.stats, rating: e.target.value}})}
                                            />
                                        ) : (
                                            <span className="text-base font-bold text-slate-900 dark:text-white mr-1">{center.stats?.rating || 'N/A'}</span>
                                        )}
                                        <span className="material-symbols-outlined text-sm">star</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Contact Info */}
                    {hasContact && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-primary">contact_support</span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{isRtl ? 'معلومات التواصل' : 'Contact Info'}</h3>
                            </div>
                            <div className="space-y-5">
                                {(isEditing || center.contact?.phone?.trim()) && (
                                    <div className="flex gap-4 items-center">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 shrink-0">
                                            <span className="material-symbols-outlined text-lg">call</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{isRtl ? 'رقم الهاتف' : 'Phone'}</p>
                                            {isEditing ? (
                                                <input
                                                    type="text" dir="ltr"
                                                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary text-slate-900 dark:text-white"
                                                    value={formData.contact.phone}
                                                    onChange={(e) => setFormData({...formData, contact: {...formData.contact, phone: e.target.value}})}
                                                />
                                            ) : (
                                                <p className="text-sm font-medium text-slate-900 dark:text-white" dir="ltr">{center.contact.phone}</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {(isEditing || center.contact?.email?.trim()) && (
                                    <div className="flex gap-4 items-center">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 shrink-0">
                                            <span className="material-symbols-outlined text-lg">mail</span>
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{isRtl ? 'البريد الإلكتروني' : 'Email'}</p>
                                            {isEditing ? (
                                                <input
                                                    type="email" dir="ltr"
                                                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary text-slate-900 dark:text-white"
                                                    value={formData.contact.email}
                                                    onChange={(e) => setFormData({...formData, contact: {...formData.contact, email: e.target.value}})}
                                                />
                                            ) : (
                                                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{center.contact.email}</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {(isEditing || center.contact?.location?.trim()) && (
                                    <div className="flex gap-4 items-center">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 shrink-0">
                                            <span className="material-symbols-outlined text-lg">location_on</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{isRtl ? 'المقر' : 'Location'}</p>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary text-slate-900 dark:text-white"
                                                    value={formData.contact.location}
                                                    onChange={(e) => setFormData({...formData, contact: {...formData.contact, location: e.target.value}})}
                                                />
                                            ) : (
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">{center.contact.location}</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {(isEditing || center.officialUrl?.trim()) && (
                                    <div className="flex gap-4 items-center">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 shrink-0">
                                            <span className="material-symbols-outlined text-lg">language</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{isRtl ? 'الموقع الإلكتروني' : 'Website'}</p>
                                            {isEditing ? (
                                                <input
                                                    type="url" dir="ltr" placeholder="https://"
                                                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm outline-none focus:border-primary text-slate-900 dark:text-white"
                                                    value={formData.officialUrl}
                                                    onChange={(e) => setFormData({...formData, officialUrl: e.target.value})}
                                                />
                                            ) : (
                                                <a href={center.officialUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-500 hover:underline" dir="ltr">
                                                    {center.officialUrl}
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
