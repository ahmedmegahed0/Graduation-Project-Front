import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../../context/ThemeContext';
import { useGlobalData } from '../../../context/GlobalDataContext';
import ConfirmModal from '../../../components/common/ConfirmModal';

export default function AdminCenters() {
    const { isRtl } = useThemeContext();
    const navigate = useNavigate();
    const { centers, centerCategories, updateCenterCategories, addCenter, deleteCenter, toggleCenterStatus } = useGlobalData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCategoriesModalOpen, setIsCategoriesModalOpen] = useState(false);
    const [newCategoryAr, setNewCategoryAr] = useState('');
    const [newCategoryEn, setNewCategoryEn] = useState('');
    const [formData, setFormData] = useState({ nameAr: '', nameEn: '', descriptionAr: '', descriptionEn: '', category: '', image: '' });

    const handleAddCategory = (e) => {
        e.preventDefault();
        if (newCategoryAr.trim() && newCategoryEn.trim()) {
            const newCat = {
                id: Date.now().toString(),
                nameAr: newCategoryAr.trim(),
                nameEn: newCategoryEn.trim()
            };
            updateCenterCategories([...centerCategories, newCat]);
            setNewCategoryAr('');
            setNewCategoryEn('');
        }
    };

    const handleDeleteCategory = (catToDel) => {
        updateCenterCategories(centerCategories.filter(c => {
            if (typeof c === 'object') return c.id !== catToDel.id;
            return c !== catToDel;
        }));
    };

    const handleAdd = (e) => {
        e.preventDefault();
        addCenter({ 
            ...formData, 
            descriptionEn: formData.descriptionEn || formData.descriptionAr,
            nameEn: formData.nameEn || formData.nameAr,
            status: 'active' 
        });
        setIsModalOpen(false);
        setFormData({ nameAr: '', nameEn: '', descriptionAr: '', descriptionEn: '', category: '', image: '' });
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

    const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });

    const handleDeleteClick = (id) => {
        setDeleteModal({ isOpen: true, id });
    };

    const confirmDelete = async () => {
        try {
            await deleteCenter(deleteModal.id);
        } catch (error) {
            alert(isRtl ? 'حدث خطأ أثناء الحذف: ' + error.message : 'Error deleting center: ' + error.message);
        } finally {
            setDeleteModal({ isOpen: false, id: null });
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-primary rounded-full"></div>
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {isRtl ? 'إدارة المراكز والوحدات' : 'Centers & Units Management'}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {isRtl ? 'إدارة المراكز والوحدات ذات الطابع الخاص' : 'Manage special centers and units'}
                        </p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setIsCategoriesModalOpen(true)}
                        className={`bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-sm shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}
                    >
                        <span className="material-symbols-outlined text-sm">category</span> 
                        {isRtl ? 'إدارة الفئات' : 'Manage Categories'}
                    </button>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className={`bg-primary hover:bg-primary/90 text-slate-900 px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}
                    >
                        <span className="material-symbols-outlined text-sm">add</span> 
                        {isRtl ? 'إضافة مركز جديد' : 'Add New Center'}
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-xl overflow-x-auto">
                <table className={`w-full ${isRtl ? 'text-right' : 'text-left'}`}>
                    <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isRtl ? 'المركز' : 'Center'}</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">{isRtl ? 'الفئة' : 'Category'}</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">{isRtl ? 'الحالة' : 'Status'}</th>
                            <th className={`px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isRtl ? 'text-left' : 'text-right'}`}>{isRtl ? 'إجراءات' : 'Actions'}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-900 dark:text-white">
                        {(centers || []).map((center) => (
                            <tr key={center.id} className="hover:bg-primary/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 p-1 bg-black/5 dark:bg-white/5">
                                            <img alt={center.nameAr} className="w-full h-full object-cover rounded-lg" loading="lazy" src={center.image || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070'} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">{isRtl ? center.nameAr : (center.nameEn || center.nameAr)}</p>
                                            <p className="text-xs text-slate-500 truncate max-w-xs">{isRtl ? center.descriptionAr : (center.descriptionEn || center.descriptionAr)}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-xs font-bold text-slate-900 dark:text-white">
                                        {(() => {
                                            const cat = centerCategories.find(c => (typeof c === 'object' ? c.id === center.category : c === center.category));
                                            if (!cat) return center.category;
                                            return typeof cat === 'object' ? (isRtl ? cat.nameAr : cat.nameEn) : cat;
                                        })()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button 
                                        onClick={() => toggleCenterStatus(center.id)}
                                        className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                                            center.status === 'active' 
                                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20' 
                                            : 'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20'
                                        }`}
                                    >
                                        {center.status === 'active' ? (isRtl ? 'نشط' : 'Active') : (isRtl ? 'غير نشط' : 'Inactive')}
                                    </button>
                                </td>
                                <td className={`px-6 py-4 ${isRtl ? 'text-left' : 'text-right'}`}>
                                    <div className={`flex items-center gap-1 ${isRtl ? 'justify-end' : 'justify-end'}`}>
                                        <button 
                                            onClick={() => navigate(`/dashboard/super-admin/centers/${center.id}`)}
                                            className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-all" 
                                            title={isRtl ? "عرض التفاصيل" : "View Details"}
                                        >
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteClick(center.id)}
                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all" 
                                            title={isRtl ? "حذف" : "Delete"}
                                        >
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Center Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm fade-in">
                    <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden slide-up">
                        <div className="p-6 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                {isRtl ? 'إضافة مركز جديد' : 'Add New Center'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-500 transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleAdd} className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                        {isRtl ? 'اسم المركز (عربي)' : 'Center Name (AR)'}
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.nameAr}
                                        onChange={(e) => setFormData({...formData, nameAr: e.target.value})}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                        {isRtl ? 'اسم المركز (إنجليزي)' : 'Center Name (EN)'}
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.nameEn}
                                        onChange={(e) => setFormData({...formData, nameEn: e.target.value})}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                    {isRtl ? 'الفئة' : 'Category'}
                                </label>
                                <select
                                    required
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                                >
                                    <option value="">{isRtl ? 'اختر فئة...' : 'Select category...'}</option>
                                    {centerCategories.map((cat, idx) => {
                                        const isObj = typeof cat === 'object';
                                        const val = isObj ? cat.id : cat;
                                        const label = isObj ? (isRtl ? cat.nameAr : cat.nameEn) : cat;
                                        return <option key={val || idx} value={val}>{label}</option>
                                    })}
                                </select>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                        {isRtl ? 'الوصف (عربي)' : 'Description (AR)'}
                                    </label>
                                    <textarea
                                        required
                                        value={formData.descriptionAr}
                                        onChange={(e) => setFormData({...formData, descriptionAr: e.target.value})}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white min-h-[100px] resize-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                        {isRtl ? 'الوصف (إنجليزي)' : 'Description (EN)'}
                                    </label>
                                    <textarea
                                        required
                                        value={formData.descriptionEn}
                                        onChange={(e) => setFormData({...formData, descriptionEn: e.target.value})}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white min-h-[100px] resize-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                                    {isRtl ? 'صورة المركز (رفع من الجهاز)' : 'Center Image (Upload)'}
                                </label>
                                <div className="relative">
                                    <input
                                        required={!formData.image}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                                    />
                                    {formData.image && (
                                        <div className="mt-3 relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10">
                                            <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                            <button 
                                                type="button"
                                                onClick={() => setFormData({...formData, image: ''})}
                                                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-lg hover:bg-red-600 transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-sm">close</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                                >
                                    {isRtl ? 'إلغاء' : 'Cancel'}
                                </button>
                                <button
                                    type="submit"
                                    className="bg-primary hover:bg-primary/90 text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20"
                                >
                                    {isRtl ? 'حفظ' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Categories Modal */}
            {isCategoriesModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm fade-in">
                    <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden slide-up flex flex-col max-h-[80vh]">
                        <div className="p-6 border-b border-slate-100 dark:border-white/5 flex justify-between items-center shrink-0">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                {isRtl ? 'إدارة الفئات' : 'Manage Categories'}
                            </h3>
                            <button onClick={() => setIsCategoriesModalOpen(false)} className="text-slate-400 hover:text-red-500 transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto flex-1 space-y-4">
                            <form onSubmit={handleAddCategory} className="flex flex-col gap-3">
                                <input
                                    type="text"
                                    required
                                    value={newCategoryAr}
                                    onChange={(e) => setNewCategoryAr(e.target.value)}
                                    placeholder={isRtl ? 'اسم الفئة (عربي)...' : 'Category Name (AR)...'}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                                />
                                <input
                                    type="text"
                                    required
                                    value={newCategoryEn}
                                    onChange={(e) => setNewCategoryEn(e.target.value)}
                                    placeholder={isRtl ? 'اسم الفئة (إنجليزي)...' : 'Category Name (EN)...'}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                                />
                                <button
                                    type="submit"
                                    disabled={!newCategoryAr.trim() || !newCategoryEn.trim()}
                                    className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-slate-900 px-4 py-2.5 rounded-xl text-sm font-bold transition-all mt-1"
                                >
                                    {isRtl ? 'إضافة' : 'Add'}
                                </button>
                            </form>

                            <div className="space-y-2 mt-4">
                                {centerCategories.length === 0 ? (
                                    <p className="text-center text-sm text-slate-500 dark:text-slate-400 py-4">
                                        {isRtl ? 'لا توجد فئات بعد' : 'No categories yet'}
                                    </p>
                                ) : (
                                    centerCategories.map((cat, idx) => {
                                        const isObj = typeof cat === 'object';
                                        const catId = isObj ? cat.id : cat;
                                        const nameAr = isObj ? cat.nameAr : cat;
                                        const nameEn = isObj ? cat.nameEn : cat;

                                        return (
                                            <div key={catId || idx} className="flex items-center justify-between bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{nameAr}</span>
                                                    <span className="text-xs text-slate-500">{nameEn}</span>
                                                </div>
                                                <button
                                                    onClick={() => handleDeleteCategory(cat)}
                                                    className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 shrink-0"
                                                    title={isRtl ? 'حذف' : 'Delete'}
                                                >
                                                    <span className="material-symbols-outlined text-sm">delete</span>
                                                </button>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <ConfirmModal 
                isOpen={deleteModal.isOpen}
                title={isRtl ? 'حذف المركز' : 'Delete Center'}
                message={isRtl ? 'هل أنت متأكد من حذف هذا المركز؟ هذا الإجراء لا يمكن التراجع عنه.' : 'Are you sure you want to delete this center? This action cannot be undone.'}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteModal({ isOpen: false, id: null })}
            />
        </div>
    );
}
