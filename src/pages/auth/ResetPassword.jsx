import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import loginBanner from '../../assets/login-banner.webp';

export default function ResetPassword() {
    const { isRtl } = useThemeContext();
    const { updatePassword } = useAuth();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                setStatus({ type: 'error', message: isRtl ? 'رابط غير صالح أو منتهي الصلاحية. الرجاء طلب رابط جديد.' : 'Invalid or expired link. Please request a new one.' });
            }
        };
        checkSession();
    }, [isRtl]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            setStatus({ type: 'error', message: isRtl ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.' });
            return;
        }

        if (password.length < 6) {
            setStatus({ type: 'error', message: isRtl ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.' });
            return;
        }

        setIsLoading(true);
        setStatus({ type: '', message: '' });
        
        const result = await updatePassword(password);
        if (result.success) {
            setStatus({ type: 'success', message: isRtl ? 'تم تحديث كلمة المرور بنجاح! جاري التوجيه...' : 'Password updated successfully! Redirecting...' });
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } else {
            setStatus({ type: 'error', message: result.message });
        }
        setIsLoading(false);
    };

    return (
        <div className="flex w-full min-h-[calc(100vh-80px)]">
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
                <img
                    alt="University Campus"
                    className="absolute inset-0 w-full h-full object-cover"
                    src={loginBanner}
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-16 text-white bg-gradient-to-t from-black/80 to-transparent">
                    <h1 className="text-4xl font-bold mb-4">
                        {isRtl ? 'تمكين مستقبل التعلم' : 'Empowering the Future of Learning'}
                    </h1>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white dark:bg-gray-900 overflow-y-auto">
                <div className="w-full max-w-md mt-10 lg:mt-0">
                    <div className="flex flex-col items-center mb-10">
                        <div className="text-primary size-16 mb-6">
                            <span className="material-symbols-outlined text-[64px]">password</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center">
                            {isRtl ? 'إعادة تعيين كلمة المرور' : 'Reset Password'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-center">
                            {isRtl ? 'الرجاء إدخال كلمة المرور الجديدة الخاصة بك.' : 'Please enter your new password.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="password">
                                {isRtl ? 'كلمة المرور الجديدة' : 'New Password'}
                            </label>
                            <div className="relative">
                                <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-xl ${isRtl ? 'right-3' : 'left-3'}`}>
                                    lock
                                </span>
                                <input
                                    id="password" type="password" required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`w-full py-3 bg-slate-50 dark:bg-gray-800/50 border border-slate-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="confirmPassword">
                                {isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                            </label>
                            <div className="relative">
                                <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-xl ${isRtl ? 'right-3' : 'left-3'}`}>
                                    lock_reset
                                </span>
                                <input
                                    id="confirmPassword" type="password" required
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`w-full py-3 bg-slate-50 dark:bg-gray-800/50 border border-slate-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                                />
                            </div>
                        </div>

                        {status.message && (
                            <div className={`p-4 text-sm font-medium rounded-lg text-center ${status.type === 'success' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
                                {status.message}
                            </div>
                        )}

                        <button disabled={isLoading || (status.type === 'error' && status.message.includes('Invalid'))} type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/30 hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? (isRtl ? 'جاري التحديث...' : 'Updating...') : (isRtl ? 'تحديث كلمة المرور' : 'Update Password')}
                            {!isLoading && <span className={`material-symbols-outlined text-xl ${isRtl ? 'rotate-180' : ''}`}>save</span>}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
