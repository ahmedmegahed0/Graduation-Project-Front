import React, { useState } from 'react';
import { useThemeContext } from '../../context/ThemeContext';
import { useCollegeContext } from '../../context/CollegeContext';
import { useAuth } from '../../context/AuthContext';

export default function AdminStaff() {
    const { isRtl } = useThemeContext();
    const { currentCollegeId } = useAuth();
    const { colleges, addStaff, updateStaff, deleteStaff } = useCollegeContext();
    
    // Fallback if not loaded
    const college = colleges[currentCollegeId];
    const staffList = college?.staff || [];
    const departments = college?.departments || [];

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [staffToDelete, setStaffToDelete] = useState(null);
    const [newStaff, setNewStaff] = useState({ name: '', nameAr: '', role: '', roleAr: '', email: '', departmentId: '', status: 'active', password: '', selectedRoleIds: [] });
    const [editingStaff, setEditingStaff] = useState(null);

    const AVAILABLE_ROLES = [
        { id: 'doctor', en: 'Doctor', ar: 'طبيب/دكتور' },
        { id: 'assistant', en: 'Assistant', ar: 'معيد/مساعد' },
        { id: 'professor', en: 'Professor', ar: 'أستاذ دكتور' },
        { id: 'dean', en: 'Dean', ar: 'عميد الكلية' },
        { id: 'head', en: 'Head of Dept.', ar: 'رئيس قسم' }
    ];

    const handleAddStaff = (e) => {
        e.preventDefault();
        addStaff(currentCollegeId, newStaff);
        setIsAddModalOpen(false);
        setNewStaff({ name: '', nameAr: '', role: '', roleAr: '', email: '', departmentId: '', status: 'active', password: '', selectedRoleIds: [] });
    };

    const confirmDelete = () => {
        if(staffToDelete) {
            deleteStaff(currentCollegeId, staffToDelete.id);
            setStaffToDelete(null);
        }
    };

    const handleEditClick = (staffMember) => {
        setEditingStaff(staffMember);
        setIsEditModalOpen(true);
    };

    const handleUpdateStaff = (e) => {
        e.preventDefault();
        updateStaff(currentCollegeId, editingStaff.id, editingStaff);
        setIsEditModalOpen(false);
        setEditingStaff(null);
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-gray-900/50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {isRtl ? 'إدارة هيئة التدريس' : 'Manage Faculty'}
                        </h2>
                        <p className="text-slate-500 mt-1 font-medium">
                            {isRtl ? 'دليل شامل لأعضاء هيئة التدريس ورؤساء الأقسام' : 'Comprehensive directory of academic staff and department heads'}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                        >
                            <span className="material-symbols-outlined text-lg">person_add</span>
                            <span>{isRtl ? 'إضافة عضو هيئة تدريس' : 'Add Faculty Member'}</span>
                        </button>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-slate-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">group</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{isRtl ? 'إجمالي الموظفين' : 'Total Staff'}</p>
                            <p className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">{staffList.length}</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-slate-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">verified_user</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{isRtl ? 'نشط' : 'Active'}</p>
                            <p className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">
                                {staffList.filter(s => s.status === 'active').length}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-slate-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">school</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{isRtl ? 'الأقسام' : 'Departments'}</p>
                            <p className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">{departments.length}</p>
                        </div>
                    </div>
                </div>

                {/* Faculty Table */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
                    <div className="overflow-x-auto">
                        <table className={`w-full border-collapse ${isRtl ? 'text-right' : 'text-left'}`}>
                            <thead>
                                <tr className="bg-white dark:bg-gray-800 border-b border-slate-100 dark:border-gray-700">
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{isRtl ? 'عضو هيئة التدريس' : 'Faculty Member'}</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{isRtl ? 'القسم' : 'Department'}</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{isRtl ? 'التعيين' : 'Designation'}</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{isRtl ? 'البريد الإلكتروني' : 'Email'}</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">{isRtl ? 'الحالة' : 'Status'}</th>
                                    <th className={`px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap ${isRtl ? 'text-left' : 'text-right'}`}>{isRtl ? 'الإجراءات' : 'Actions'}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-gray-700">
                                {staffList.map((member) => {
                                    const dept = departments.find(d => d.id === member.departmentId);
                                    return (
                                        <tr key={member.id} className="hover:bg-slate-50/80 dark:hover:bg-gray-700/50 transition-colors group">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                                                        {(member.name || member.nameAr).substring(0,2).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{isRtl ? member.nameAr : member.name}</p>
                                                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight" dir="ltr">ID: #{member.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-600 dark:text-slate-300">
                                                {dept ? (isRtl ? dept.nameAr : dept.name) : '-'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">{isRtl ? member.roleAr : member.role}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 italic">{member.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${member.status === 'active' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300'}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                                                    {member.status === 'active' ? (isRtl ? 'نشط' : 'Active') : (isRtl ? 'غير نشط' : 'Inactive')}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 whitespace-nowrap ${isRtl ? 'text-left' : 'text-right'}`}>
                                                <div className={`flex items-center ${isRtl ? 'justify-start' : 'justify-end'} gap-1`}>
                                                    <button onClick={() => handleEditClick(member)} className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all" title={isRtl ? "تعديل بيانات العضو" : "Edit Member"}>
                                                        <span className="material-symbols-outlined text-[20px]">edit</span>
                                                    </button>
                                                    <button onClick={() => setStaffToDelete(member)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all" title={isRtl ? "حذف العضو" : "Delete Member"}>
                                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {staffList.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-8 text-slate-500">{isRtl ? 'لا يوجد أعضاء هيئة تدريس' : 'No staff found'}</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-xl">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                            {isRtl ? 'إضافة عضو جديد' : 'Add New Staff'}
                        </h3>
                        <form onSubmit={handleAddStaff} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (EN)' : 'Name (EN)'}</label>
                                    <input required value={newStaff.name} onChange={e => setNewStaff({...newStaff, name: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (AR)' : 'Name (AR)'}</label>
                                    <input required value={newStaff.nameAr} onChange={e => setNewStaff({...newStaff, nameAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{isRtl ? 'الأدوار (يمكنك اختيار أكثر من واحد)' : 'Roles (Select multiple)'}</label>
                                    <div className="flex flex-wrap gap-2">
                                        {AVAILABLE_ROLES.map(r => {
                                            const isSelected = newStaff.selectedRoleIds?.includes(r.id);
                                            return (
                                                <button
                                                    type="button"
                                                    key={r.id}
                                                    onClick={() => {
                                                        let newIds = newStaff.selectedRoleIds || [];
                                                        if (isSelected) {
                                                            newIds = newIds.filter(id => id !== r.id);
                                                        } else {
                                                            newIds = [...newIds, r.id];
                                                        }
                                                        
                                                        // Map to strings
                                                        const selectedObjects = AVAILABLE_ROLES.filter(role => newIds.includes(role.id));
                                                        const roleStr = selectedObjects.map(o => o.en).join(' & ');
                                                        const roleArStr = selectedObjects.map(o => o.ar).join(' و ');
                                                        
                                                        setNewStaff({
                                                            ...newStaff,
                                                            selectedRoleIds: newIds,
                                                            role: roleStr,
                                                            roleAr: roleArStr
                                                        });
                                                    }}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${isSelected ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}
                                                >
                                                    {isRtl ? r.ar : r.en}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'البريد' : 'Email'}</label>
                                <input required type="email" value={newStaff.email} onChange={e => setNewStaff({...newStaff, email: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'كلمة المرور (اختياري لتمكين الدخول)' : 'Password (Optional to enable login)'}</label>
                                <input type="password" value={newStaff.password || ''} onChange={e => setNewStaff({...newStaff, password: e.target.value})} placeholder={isRtl ? 'أدخل كلمة مرور لتفعيل حسابه' : 'Enter a password to enable login'} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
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
            {isEditModalOpen && editingStaff && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg p-6 shadow-xl">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                            {isRtl ? 'تعديل بيانات العضو' : 'Edit Staff'}
                        </h3>
                        <form onSubmit={handleUpdateStaff} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (EN)' : 'Name (EN)'}</label>
                                    <input required value={editingStaff.name} onChange={e => setEditingStaff({...editingStaff, name: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الاسم (AR)' : 'Name (AR)'}</label>
                                    <input required value={editingStaff.nameAr} onChange={e => setEditingStaff({...editingStaff, nameAr: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{isRtl ? 'الأدوار (يمكنك اختيار أكثر من واحد)' : 'Roles (Select multiple)'}</label>
                                    <div className="flex flex-wrap gap-2">
                                        {AVAILABLE_ROLES.map(r => {
                                            const isSelected = editingStaff.selectedRoleIds?.includes(r.id);
                                            return (
                                                <button
                                                    type="button"
                                                    key={r.id}
                                                    onClick={() => {
                                                        let newIds = editingStaff.selectedRoleIds || [];
                                                        if (isSelected) {
                                                            newIds = newIds.filter(id => id !== r.id);
                                                        } else {
                                                            newIds = [...newIds, r.id];
                                                        }
                                                        
                                                        // Map to strings
                                                        const selectedObjects = AVAILABLE_ROLES.filter(role => newIds.includes(role.id));
                                                        const roleStr = selectedObjects.map(o => o.en).join(' & ');
                                                        const roleArStr = selectedObjects.map(o => o.ar).join(' و ');
                                                        
                                                        setEditingStaff({
                                                            ...editingStaff,
                                                            selectedRoleIds: newIds,
                                                            role: roleStr,
                                                            roleAr: roleArStr
                                                        });
                                                    }}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${isSelected ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}
                                                >
                                                    {isRtl ? r.ar : r.en}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'البريد' : 'Email'}</label>
                                    <input required type="email" value={editingStaff.email} onChange={e => setEditingStaff({...editingStaff, email: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isRtl ? 'الحالة' : 'Status'}</label>
                                    <select required value={editingStaff.status} onChange={e => setEditingStaff({...editingStaff, status: e.target.value})} className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:border-gray-700 text-slate-900 dark:text-white bg-transparent">
                                        <option value="active">{isRtl ? 'نشط' : 'Active'}</option>
                                        <option value="inactive">{isRtl ? 'غير نشط' : 'Inactive'}</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => { setIsEditModalOpen(false); setEditingStaff(null); }} className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-gray-700 rounded-lg">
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
            {staffToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-xl text-center">
                        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 mx-auto flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-3xl">warning</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {isRtl ? 'حذف عضو هيئة التدريس؟' : 'Delete Faculty Member?'}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">
                            {isRtl 
                                ? `هل أنت متأكد من حذف ${staffToDelete.nameAr}؟ لا يمكن التراجع عن هذا الإجراء.` 
                                : `Are you sure you want to delete ${staffToDelete.name}? This action cannot be undone.`}
                        </p>
                        <div className="flex justify-center gap-3 mt-6">
                            <button onClick={() => setStaffToDelete(null)} className="px-5 py-2.5 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-gray-700 rounded-xl transition-all">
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
