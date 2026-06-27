import React from 'react';
import { useThemeContext } from '../../context/ThemeContext';

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel, isDestructive = true }) {
    const { isRtl } = useThemeContext();

    if (!isOpen) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200 ${isRtl ? 'rtl' : 'ltr'}`}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                <div className={`p-6 border-b border-slate-100 dark:border-slate-700 flex items-center gap-4 ${isDestructive ? 'text-red-500' : 'text-primary'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isDestructive ? 'bg-red-50 dark:bg-red-500/10' : 'bg-primary/10'}`}>
                        <span className="material-symbols-outlined text-2xl">
                            {isDestructive ? 'warning' : 'info'}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {title}
                    </h3>
                </div>
                
                <div className="p-6">
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        {message}
                    </p>
                </div>

                <div className={`p-4 bg-slate-50 dark:bg-slate-800/50 flex gap-3 ${isRtl ? 'justify-start' : 'justify-end'}`}>
                    <button 
                        onClick={onCancel}
                        className="px-5 py-2.5 rounded-xl font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
                    >
                        {isRtl ? 'إلغاء' : 'Cancel'}
                    </button>
                    <button 
                        onClick={onConfirm}
                        className={`px-5 py-2.5 rounded-xl font-bold text-white transition-colors ${
                            isDestructive 
                                ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/20' 
                                : 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20'
                        }`}
                    >
                        {isRtl ? 'تأكيد' : 'Confirm'}
                    </button>
                </div>
            </div>
        </div>
    );
}
