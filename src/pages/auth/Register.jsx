import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useCollegeContext } from '../../context/CollegeContext';
import registerBanner from '../../assets/register-banner.webp';

export default function Register() {
    const { isRtl } = useThemeContext();
    const navigate = useNavigate();

    const { registerStudent } = useAuth();
    const { colleges } = useCollegeContext();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', collegeId: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.confirmPassword) {
            setError(isRtl ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match');
            return;
        }
        setIsLoading(true);
        const { success, message } = await registerStudent(formData.email, formData.password, formData.name, formData.collegeId);
        setIsLoading(false);
        if (success) {
            navigate('/student/dashboard');
        } else {
            setError(message);
        }
    };


    return (
        <div className="relative w-full h-[calc(100vh-80px)] flex items-center justify-center px-4 overflow-hidden font-display">
            {/* Background Image & Effects */}
            <div className="absolute inset-0 z-0">
                <img
                    alt="University Campus"
                    className="w-full h-full object-cover scale-105"
                    src={registerBanner}
                />
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"></div>
                {/* Decorative glowing blobs */}
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Form Container */}
            <div className="relative z-10 w-full max-w-[540px] bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-6 md:p-8 transition-all duration-500 hover:shadow-[0_8px_50px_rgba(0,0,0,0.3)] mt-6">
                
                {/* Logo Badge */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-primary to-amber-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 rotate-3 hover:rotate-6 hover:scale-110 transition-all duration-300">
                    <span className="material-symbols-outlined text-white text-3xl">person_add</span>
                </div>

                <div className="mt-6 mb-5 text-center">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                        {isRtl ? 'إنشاء حساب' : 'Create Account'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] font-medium">
                        {isRtl ? 'انضم إلى مجتمعنا الأكاديمي اليوم وابدأ رحلتك' : 'Join our academic community today and start your journey'}
                    </p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[13px] font-bold rounded-xl text-center flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-base">error</span>
                        {typeof error === 'string' ? error : JSON.stringify(error)}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                            {isRtl ? 'الاسم بالكامل' : 'Full Name'}
                        </label>
                        <div className="relative group">
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-colors group-focus-within:text-primary ${isRtl ? 'right-4' : 'left-4'}`}>person</span>
                            <input
                                type="text" required
                                placeholder={isRtl ? "أحمد محمد" : "John Doe"}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className={`w-full py-2.5 h-11 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm placeholder:text-slate-400 dark:text-white ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                            {isRtl ? 'البريد الإلكتروني' : 'Email Address'}
                        </label>
                        <div className="relative group">
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-colors group-focus-within:text-primary ${isRtl ? 'right-4' : 'left-4'}`}>mail</span>
                            <input
                                type="email" required
                                placeholder="j.doe@university.edu"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className={`w-full py-2.5 h-11 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm placeholder:text-slate-400 dark:text-white ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                            {isRtl ? 'اختر الكلية' : 'Select College'}
                        </label>
                        <div className="relative group">
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-colors group-focus-within:text-primary ${isRtl ? 'right-4' : 'left-4'}`}>account_balance</span>
                            <select
                                required
                                value={formData.collegeId}
                                onChange={(e) => setFormData({ ...formData, collegeId: e.target.value })}
                                className={`w-full py-2.5 h-11 appearance-none bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm cursor-pointer dark:text-white ${isRtl ? 'pr-11 pl-10' : 'pl-11 pr-10'}`}
                            >
                                <option disabled value="">{isRtl ? 'اختر كليتك' : 'Choose your faculty'}</option>
                                {Object.values(colleges).map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {isRtl ? (c.name_ar || c.name) : c.name}
                                    </option>
                                ))}
                            </select>
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg ${isRtl ? 'left-3' : 'right-3'}`}>expand_more</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                                {isRtl ? 'كلمة المرور' : 'Password'}
                            </label>
                            <div className="relative group">
                                <input
                                    type="password" required placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full py-2.5 h-11 px-4 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                                {isRtl ? 'تأكيد كلمة المرور' : 'Confirm'}
                            </label>
                            <div className="relative group">
                                <input
                                    type="password" required placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className="w-full py-2.5 h-11 px-4 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1 px-1">
                        <div className="relative flex items-center">
                            <input type="checkbox" id="terms" required className="peer w-4 h-4 opacity-0 absolute cursor-pointer z-10" />
                            <div className="w-4 h-4 rounded border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center peer-checked:bg-primary peer-checked:border-primary transition-colors bg-white dark:bg-slate-800">
                                <span className="material-symbols-outlined text-white text-[12px] font-black opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                            </div>
                        </div>
                        <label htmlFor="terms" className="text-[13px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer select-none leading-relaxed">
                            {isRtl ? 'أوافق على ' : 'I accept the '}
                            <Link to="#" className="text-primary hover:text-amber-500 transition-colors inline-block">
                                {isRtl ? 'الشروط والأحكام' : 'Terms & Conditions'}
                            </Link>
                        </label>
                    </div>

                    <button disabled={isLoading} type="submit" className="w-full mt-5 bg-gradient-to-r from-primary to-amber-500 text-white font-black text-base py-3 h-12 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                        <span className="relative z-10">{isLoading ? (isRtl ? 'جاري الإنشاء...' : 'Creating Account...') : (isRtl ? 'إنشاء حساب' : 'Create Account')}</span>
                        {!isLoading && <span className={`material-symbols-outlined text-xl relative z-10 group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform duration-300 ${isRtl ? 'rotate-180' : ''}`}>arrow_forward</span>}
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    </button>
                </form>

                <div className="mt-6 text-center pt-5 border-t border-slate-200/50 dark:border-slate-700/50">
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] font-bold">
                        {isRtl ? 'لديك حساب بالفعل؟ ' : 'Already have an account? '}
                        <Link to="/login" className="text-primary hover:text-amber-500 transition-colors inline-flex items-center gap-1 group">
                            <span>{isRtl ? 'تسجيل الدخول هنا' : 'Login here'}</span>
                            <span className={`material-symbols-outlined text-[13px] group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform ${isRtl ? 'rotate-180' : ''}`}>arrow_forward</span>
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
