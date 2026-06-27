import React, { useState } from 'react';
import { useGlobalData } from '../../../context/GlobalDataContext';
import { useThemeContext } from '../../../context/ThemeContext';
import FileUploader from '../../../components/common/FileUploader';
import ConfirmModal from '../../../components/common/ConfirmModal';

export default function StudentProjectsManagement() {
    const { studentProjects, addStudentProject, updateStudentProject, deleteStudentProject } = useGlobalData();
    const { isRtl } = useThemeContext();

    const [isEditing, setIsEditing] = useState(false);
    const [currentProjectId, setCurrentProjectId] = useState(null);
    const [formData, setFormData] = useState({
        titleEn: '', titleAr: '', descriptionEn: '', descriptionAr: '', collegeEn: '', collegeAr: '', image: ''
    });

    const handleOpenForm = (projectItem = null) => {
        if (projectItem) {
            setIsEditing(true);
            setCurrentProjectId(projectItem.id);
            setFormData(projectItem);
        } else {
            setIsEditing(true);
            setCurrentProjectId(null);
            setFormData({ titleEn: '', titleAr: '', descriptionEn: '', descriptionAr: '', collegeEn: '', collegeAr: '', image: '' });
        }
    };

    const handleCloseForm = () => {
        setIsEditing(false);
        setCurrentProjectId(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (currentProjectId) {
            updateStudentProject(currentProjectId, formData);
        } else {
            addStudentProject(formData);
        }
        handleCloseForm();
    };

    const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });

    const handleDeleteClick = (id) => {
        setDeleteModal({ isOpen: true, id });
    };

    const confirmDelete = async () => {
        try {
            await deleteStudentProject(deleteModal.id);
        } catch (error) {
            alert(isRtl ? 'حدث خطأ أثناء الحذف: ' + error.message : 'Error deleting project: ' + error.message);
        } finally {
            setDeleteModal({ isOpen: false, id: null });
        }
    };

    return (
        <div className={`p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in ${isRtl ? 'rtl' : 'ltr'}`}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {isRtl ? 'إدارة مشاريع الطلاب' : 'Student Projects Management'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        {isRtl ? 'نشر وإدارة جميع المشاريع الطلابية وابتكاراتهم.' : 'Publish and manage all student projects and innovations.'}
                    </p>
                </div>
                {!isEditing && (
                    <button onClick={() => handleOpenForm()} className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/30 transition-all">
                        <span className="material-symbols-outlined">add</span>
                        {isRtl ? 'إضافة مشروع' : 'Add Project'}
                    </button>
                )}
            </div>

            {isEditing ? (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-xl fade-in">
                    <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                        {currentProjectId ? (isRtl ? 'تعديل المشروع' : 'Edit Project') : (isRtl ? 'إضافة مشروع جديد' : 'Create New Project')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">{isRtl ? 'العنوان (إنجليزي)' : 'Title (EN)'}</label>
                                <input name="titleEn" value={formData.titleEn} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">{isRtl ? 'الوصف (إنجليزي)' : 'Description (EN)'}</label>
                                <textarea name="descriptionEn" value={formData.descriptionEn} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" rows="3"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">{isRtl ? 'الكلية (إنجليزي)' : 'College (EN)'}</label>
                                <input name="collegeEn" value={formData.collegeEn} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                        </div>
                        <div className="space-y-4" dir="rtl">
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2 text-right">{isRtl ? 'العنوان (عربي)' : 'Title (AR)'}</label>
                                <input name="titleAr" value={formData.titleAr} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2 text-right">{isRtl ? 'الوصف (عربي)' : 'Description (AR)'}</label>
                                <textarea name="descriptionAr" value={formData.descriptionAr} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" rows="3"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2 text-right">{isRtl ? 'الكلية (عربي)' : 'College (AR)'}</label>
                                <input name="collegeAr" value={formData.collegeAr} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <FileUploader 
                                label={isRtl ? 'صورة المشروع' : 'Project Image'}
                                value={formData.image}
                                onChange={val => setFormData({...formData, image: val})}
                                type="image"
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button onClick={handleSave} className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition">
                            {isRtl ? 'حفظ المشروع' : 'Save Project'}
                        </button>
                        <button onClick={handleCloseForm} className="bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white px-6 py-2.5 rounded-lg font-bold hover:bg-slate-300 dark:hover:bg-white/20 transition">
                            {isRtl ? 'إلغاء' : 'Cancel'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {studentProjects.map(item => (
                        <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm group flex flex-col">
                            <div className="h-48 relative">
                                <img src={item.image} alt={item.titleEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-2 left-2 bg-primary/90 backdrop-blur-md text-white px-3 py-1 text-xs font-bold rounded-full">
                                    {isRtl ? item.collegeAr : item.collegeEn}
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h4 className="font-bold text-lg text-slate-900 dark:text-white line-clamp-1 mb-2">
                                    {isRtl ? item.titleAr : item.titleEn}
                                </h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 flex-1">
                                    {isRtl ? item.descriptionAr : item.descriptionEn}
                                </p>
                                <div className="flex gap-2 justify-end mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
                                    <button onClick={() => handleOpenForm(item)} className="p-2 text-slate-400 hover:text-primary bg-slate-100 hover:bg-primary/10 dark:bg-white/5 rounded-lg transition-colors">
                                        <span className="material-symbols-outlined text-[18px]">edit</span>
                                    </button>
                                    <button onClick={() => handleDeleteClick(item.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all" title={isRtl ? "حذف" : "Delete"}>
                                        <span className="material-symbols-outlined text-lg">delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {studentProjects.length === 0 && (
                        <div className="col-span-full py-12 text-center text-slate-500">
                            {isRtl ? 'لا توجد مشاريع.' : 'No projects found.'}
                        </div>
                    )}
                </div>
            )}

            <ConfirmModal 
                isOpen={deleteModal.isOpen}
                title={isRtl ? 'حذف المشروع' : 'Delete Project'}
                message={isRtl ? 'هل أنت متأكد من حذف هذا المشروع؟ هذا الإجراء لا يمكن التراجع عنه.' : 'Are you sure you want to delete this project? This action cannot be undone.'}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteModal({ isOpen: false, id: null })}
            />
        </div>
    );
}
