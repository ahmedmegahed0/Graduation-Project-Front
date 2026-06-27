import React, { useState } from 'react';
import { useGlobalData } from '../../../context/GlobalDataContext';
import { useThemeContext } from '../../../context/ThemeContext';
import ConfirmModal from '../../../components/common/ConfirmModal';

export default function EventManagement() {
    const { events, addEvent, updateEvent, deleteEvent } = useGlobalData();
    const { isRtl } = useThemeContext();

    const [isEditing, setIsEditing] = useState(false);
    const [currentEventId, setCurrentEventId] = useState(null);
    const [formData, setFormData] = useState({
        titleEn: '', titleAr: '', date: '', time: '', locationEn: '', locationAr: ''
    });

    const handleOpenForm = (eventItem = null) => {
        if (eventItem) {
            setIsEditing(true);
            setCurrentEventId(eventItem.id);
            setFormData(eventItem);
        } else {
            setIsEditing(true);
            setCurrentEventId(null);
            setFormData({ titleEn: '', titleAr: '', date: new Date().toISOString().split('T')[0], time: '', locationEn: '', locationAr: '' });
        }
    };

    const handleCloseForm = () => {
        setIsEditing(false);
        setCurrentEventId(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (currentEventId) {
            updateEvent(currentEventId, formData);
        } else {
            addEvent(formData);
        }
        handleCloseForm();
    };

    const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });

    const handleDeleteClick = (id) => {
        setDeleteModal({ isOpen: true, id });
    };

    const confirmDelete = async () => {
        try {
            await deleteEvent(deleteModal.id);
        } catch (error) {
            alert(isRtl ? 'حدث خطأ أثناء الحذف: ' + error.message : 'Error deleting event: ' + error.message);
        } finally {
            setDeleteModal({ isOpen: false, id: null });
        }
    };

    return (
        <div className={`p-4 md:p-8 max-w-[1600px] w-full mx-auto space-y-8 fade-in ${isRtl ? 'rtl' : 'ltr'}`}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {isRtl ? 'إدارة الأحداث' : 'Events Management'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        {isRtl ? 'نشر وإدارة أحداث الجامعة والمؤتمرات.' : 'Publish and manage university events and conferences.'}
                    </p>
                </div>
                {!isEditing && (
                    <button onClick={() => handleOpenForm()} className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/30 transition-all">
                        <span className="material-symbols-outlined">add</span>
                        {isRtl ? 'إضافة حدث' : 'Add Event'}
                    </button>
                )}
            </div>

            {isEditing ? (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-slate-200 dark:border-white/5 shadow-xl fade-in">
                    <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                        {currentEventId ? (isRtl ? 'تعديل الحدث' : 'Edit Event') : (isRtl ? 'إضافة حدث جديد' : 'Create New Event')}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4" dir="ltr">
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">Title (EN)</label>
                                <input name="titleEn" value={formData.titleEn} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">Location (EN)</label>
                                <input name="locationEn" value={formData.locationEn} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                        </div>
                        <div className="space-y-4" dir="rtl">
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">العنوان (عربي)</label>
                                <input name="titleAr" value={formData.titleAr} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-500 mb-2">المكان (عربي)</label>
                                <input name="locationAr" value={formData.locationAr} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-500 mb-2">{isRtl ? 'التاريخ' : 'Date'}</label>
                            <input name="date" type="date" value={formData.date} onChange={handleChange} className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-500 mb-2">{isRtl ? 'الوقت' : 'Time (e.g. 10:00 AM - 12:00 PM)'}</label>
                            <input name="time" value={formData.time} onChange={handleChange} placeholder="10:00 AM - 12:00 PM" className="w-full border rounded-xl p-3 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white outline-none focus:border-primary" />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <button onClick={handleCloseForm} className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                            {isRtl ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button onClick={handleSave} className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all">
                            {isRtl ? 'حفظ' : 'Save'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left" dir={isRtl ? 'rtl' : 'ltr'}>
                            <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold">
                                <tr>
                                    <th className="p-4">{isRtl ? 'العنوان' : 'Title'}</th>
                                    <th className="p-4">{isRtl ? 'التاريخ' : 'Date'}</th>
                                    <th className="p-4">{isRtl ? 'الوقت' : 'Time'}</th>
                                    <th className="p-4">{isRtl ? 'المكان' : 'Location'}</th>
                                    <th className="p-4 text-center">{isRtl ? 'إجراءات' : 'Actions'}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                                {events.map((e) => (
                                    <tr key={e.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold text-slate-900 dark:text-white">{isRtl ? e.titleAr : e.titleEn}</div>
                                        </td>
                                        <td className="p-4 text-slate-600 dark:text-slate-300">{e.date}</td>
                                        <td className="p-4 text-slate-600 dark:text-slate-300">{e.time}</td>
                                        <td className="p-4 text-slate-600 dark:text-slate-300">{isRtl ? e.locationAr : e.locationEn}</td>
                                        <td className="p-4">
                                            <div className="flex justify-center gap-2">
                                                <button onClick={() => handleOpenForm(e)} className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                                                    <span className="material-symbols-outlined text-sm">edit</span>
                                                </button>
                                                <button onClick={() => handleDeleteClick(e.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                                                    <span className="material-symbols-outlined text-sm">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {events.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-slate-500">
                                            {isRtl ? 'لا توجد أحداث بعد.' : 'No events found.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <ConfirmModal 
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, id: null })}
                onConfirm={confirmDelete}
                title={isRtl ? 'حذف الحدث' : 'Delete Event'}
                message={isRtl ? 'هل أنت متأكد من حذف هذا الحدث؟ هذا الإجراء لا يمكن التراجع عنه.' : 'Are you sure you want to delete this event? This action cannot be undone.'}
            />
        </div>
    );
}
