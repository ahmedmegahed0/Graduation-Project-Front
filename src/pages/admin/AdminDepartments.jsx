import React, { useState } from 'react';
import { useThemeContext } from '../../context/ThemeContext';
import { useCollegeContext } from '../../context/CollegeContext';
import { useAuth } from '../../context/AuthContext';

export default function AdminDepartments() {
    const { isRtl } = useThemeContext();
    const { currentCollegeId } = useAuth();
    const { colleges, addDepartment, deleteDepartment } = useCollegeContext();
    
    const college = colleges[currentCollegeId];
    const departments = college?.departments || [];

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [deptToDelete, setDeptToDelete] = useState(null);
    const [newDept, setNewDept] = useState({ name: '', nameAr: '', description: '', descriptionAr: '', icon: 'school' });
    const [editingDept, setEditingDept] = useState(null);

    const handleAdd = (e) => {
        e.preventDefault();
        addDepartment(currentCollegeId, newDept);
        setIsAddModalOpen(false);
        setNewDept({ name: '', nameAr: '', description: '', descriptionAr: '', icon: 'school' });
    };

    const confirmDelete = () => {
        if(deptToDelete) {
            deleteDepartment(currentCollegeId, deptToDelete.id);
            setDeptToDelete(null);
        }
    };

    const handleEditClick = (dept) => {
        setEditingDept(dept);
        setIsEditModalOpen(true);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        updateDepartment(currentCollegeId, editingDept.id, editingDept);
        setIsEditModalOpen(false);
        setEditingDept(null);
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-gray-900/50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {isRtl ? 'إدارة الأقسام' : 'Manage Departments'}
                        </h2>
                        <p className="text-slate-500 mt-1 font-medium">
                            {isRtl ? 'إعداد ومراقبة أقسام الكلية' : 'Setup and monitor college departments'}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                        >
                            <span className="material-symbols-outlined text-lg">add</span>
                            <span>{isRtl ? 'إضافة قسم جديد' : 'Add New Department'}</span>
                        </button>
                    </div>
                </div>

                {/* Departments List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {departments.map(dept => (
                        <div key={dept.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-slate-200 dark:border-gray-700 shadow-sm relative group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center">
                                    <span className="material-symbols-outlined text-2xl">{dept.icon}</span>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEditClick(dept)} className="text-slate-300 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">edit</span>
                                    </button>
                                    <button onClick={() => setDeptToDelete(dept)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all" title={isRtl ? "حذف القسم" : "Delete Department"}>
                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                    </button>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{isRtl ? dept.nameAr : dept.name}</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3">{isRtl ? dept.descriptionAr : dept.description}</p>
                        </div>
                    ))}
                    {departments.length === 0 && (
                        <div className="col-span-full text-center py-12 text-slate-500 bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700">
                            {isRtl ? 'لا توجد أقسام بعد' : 'No departments yet'}
                        </div>
                    )}
                </div>
            </div>

            {/* Add Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-xl">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                            {isRtl ? 'إضافة قسم جديد' : 'Add New Department'}
                        </h3>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (EN)' : 'Name (EN)'}</label>
                                    <input required value={newDept.name} onChange={e => setNewDept({...newDept, name: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (AR)' : 'Name (AR)'}</label>
                                    <input required value={newDept.nameAr} onChange={e => setNewDept({...newDept, nameAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الوصف (EN)' : 'Description (EN)'}</label>
                                <textarea required value={newDept.description} onChange={e => setNewDept({...newDept, description: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الوصف (AR)' : 'Description (AR)'}</label>
                                <textarea required value={newDept.descriptionAr} onChange={e => setNewDept({...newDept, descriptionAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'أيقونة Material' : 'Material Icon'}</label>
                                <input value={newDept.icon} onChange={e => setNewDept({...newDept, icon: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" placeholder="e.g. school, code" />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-gray-700 rounded-lg">
                                    {isRtl ? 'إلغاء' : 'Cancel'}
                                </button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white hover:bg-blue-700 rounded-lg">
                                    {isRtl ? 'حفظ' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Edit Modal */}
            {isEditModalOpen && editingDept && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-xl">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                            {isRtl ? 'تعديل بيانات القسم' : 'Edit Department'}
                        </h3>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (EN)' : 'Name (EN)'}</label>
                                    <input required value={editingDept.name} onChange={e => setEditingDept({...editingDept, name: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (AR)' : 'Name (AR)'}</label>
                                    <input required value={editingDept.nameAr} onChange={e => setEditingDept({...editingDept, nameAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الوصف (EN)' : 'Description (EN)'}</label>
                                <textarea required value={editingDept.description} onChange={e => setEditingDept({...editingDept, description: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الوصف (AR)' : 'Description (AR)'}</label>
                                <textarea required value={editingDept.descriptionAr} onChange={e => setEditingDept({...editingDept, descriptionAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'أيقونة Material' : 'Material Icon'}</label>
                                <input value={editingDept.icon} onChange={e => setEditingDept({...editingDept, icon: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" placeholder="e.g. school, code" />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => { setIsEditModalOpen(false); setEditingDept(null); }} className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-gray-700 rounded-lg">
                                    {isRtl ? 'إلغاء' : 'Cancel'}
                                </button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white hover:bg-blue-700 rounded-lg">
                                    {isRtl ? 'حفظ التحديثات' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Delete Modal */}
            {deptToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-xl text-center">
                        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 mx-auto flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-3xl">warning</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {isRtl ? 'حذف القسم؟' : 'Delete Department?'}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">
                            {isRtl 
                                ? `هل أنت متأكد من حذف ${deptToDelete.nameAr}؟ لا يمكن التراجع عن هذا الإجراء.` 
                                : `Are you sure you want to delete ${deptToDelete.name}? This action cannot be undone.`}
                        </p>
                        <div className="flex justify-center gap-3 mt-6">
                            <button onClick={() => setDeptToDelete(null)} className="px-5 py-2.5 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-gray-700 rounded-xl transition-all">
                                {isRtl ? 'إلغاء' : 'Cancel'}
                            </button>
                            <button onClick={confirmDelete} className="px-5 py-2.5 bg-red-500 text-white font-bold hover:bg-red-600 rounded-xl transition-all shadow-lg shadow-red-500/20">
                                {isRtl ? 'نعم، احذف' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
