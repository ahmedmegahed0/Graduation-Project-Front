import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import loginBanner from '../../assets/login-banner.webp';

export default function ForgotPassword() {
    const { isRtl } = useThemeContext();
    const { resetPassword } = useAuth();
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus({ type: '', message: '' });
        
        const result = await resetPassword(email);
        if (result.success) {
            setStatus({ type: 'success', message: isRtl ? 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.' : 'Password reset link has been sent to your email.' });
        } else {
            setStatus({ type: 'error', message: result.message });
        }
        setIsLoading(false);
    };

    return (
        <div className="flex w-full min-h-[calc(100vh-80px)]">
            {/* Left side Image */}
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
                    <p className="text-lg opacity-90 max-w-lg">
                        {isRtl
                            ? 'انضم إلى مجتمع من العلماء والمبتكرين في جامعة السادات الذكية، حيث تلتقي التقاليد بالتحول الرقمي.'
                            : 'Join a community of scholars and innovators at Sadat Smart University, where tradition meets digital transformation.'}
                    </p>
                </div>
            </div>

            {/* Right side Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white dark:bg-gray-900 overflow-y-auto">
                <div className="w-full max-w-md mt-10 lg:mt-0">
                    <div className="flex flex-col items-center mb-10">
                        <div className="text-primary size-16 mb-6">
                            <span className="material-symbols-outlined text-[64px]">lock_reset</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center">
                            {isRtl ? 'هل نسيت كلمة المرور؟' : 'Forgot Password?'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-center">
                            {isRtl ? 'أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.' : 'Enter your email and we will send you a link to reset your password.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="email">
                                {isRtl ? 'عنوان البريد الإلكتروني' : 'Email Address'}
                            </label>
                            <div className="relative">
                                <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-xl ${isRtl ? 'right-3' : 'left-3'}`}>
                                    alternate_email
                                </span>
                                <input
                                    id="email" type="email" required
                                    placeholder="name@university.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={`w-full py-3 bg-slate-50 dark:bg-gray-800/50 border border-slate-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                                />
                            </div>
                        </div>

                        {status.message && (
                            <div className={`p-4 text-sm font-medium rounded-lg text-center ${status.type === 'success' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
                                {status.message}
                            </div>
                        )}

                        <button disabled={isLoading} type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/30 hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? (isRtl ? 'جاري الإرسال...' : 'Sending...') : (isRtl ? 'إرسال رابط استعادة كلمة المرور' : 'Send Reset Link')}
                            {!isLoading && <span className={`material-symbols-outlined text-xl ${isRtl ? 'rotate-180' : ''}`}>send</span>}
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {isRtl ? 'تذكرت كلمة المرور؟ ' : 'Remember your password? '}
                            <Link to="/login" className="text-primary font-bold hover:underline flex items-center justify-center gap-1 mt-2">
                                <span className={`material-symbols-outlined text-sm ${isRtl ? 'rotate-180' : ''}`}>arrow_back</span>
                                {isRtl ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
