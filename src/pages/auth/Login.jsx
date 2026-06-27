import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import loginBanner from '../../assets/login-banner.webp';

export default function Login() {
    const { isRtl } = useThemeContext();
    const navigate = useNavigate();
    const { isAuthenticated, isStudent, isSuperAdmin, isAdmin, isDoctor, loginStudent, loginAdmin, loginDoctor, logout } = useAuth();
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // If already logged in, redirect to appropriate dashboard
    if (isAuthenticated) {
        if (isStudent) return <Navigate to="/student/dashboard" replace />;
        if (isSuperAdmin) return <Navigate to="/dashboard/super-admin" replace />;
        if (isAdmin) return <Navigate to="/dashboard/college-admin" replace />;
        if (isDoctor) return <Navigate to="/doctor/dashboard" replace />;
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        // All roles use the same Supabase authentication method
        const result = await loginStudent(email, password); // Just calls loginWithSupabase
        if (!result.success) {
            setError(result.message);
        }
        // If successful, onAuthStateChange will trigger fetchProfile,
        // which will update the context state and trigger the Navigate block above.
    };

    return (
        <div className="relative w-full h-[calc(100vh-80px)] flex items-center justify-center px-4 overflow-hidden font-display">
            {/* Background Image & Effects */}
            <div className="absolute inset-0 z-0">
                <img
                    alt="University Campus"
                    className="w-full h-full object-cover scale-105"
                    src={loginBanner}
                />
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"></div>
                {/* Decorative glowing blobs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Form Container */}
            <div className="relative z-10 w-full max-w-[500px] bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-6 md:p-8 transition-all duration-500 hover:shadow-[0_8px_50px_rgba(0,0,0,0.3)] mt-8">
                
                {/* Logo Badge */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-primary to-amber-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/40 rotate-3 hover:rotate-6 hover:scale-110 transition-all duration-300">
                    <span className="material-symbols-outlined text-white text-4xl">school</span>
                </div>

                <div className="mt-8 mb-6 text-center">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                        {isRtl ? 'مرحبًا بعودتك' : 'Welcome Back'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                        {isRtl ? 'الرجاء إدخال بيانات الاعتماد الخاصة بك لتسجيل الدخول' : 'Please enter your credentials to log in'}
                    </p>
                </div>

                {/* Role Tabs */}
                <div className="mb-6">
                    <div className="flex bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-xl backdrop-blur-sm relative">
                        {['student', 'admin', 'super', 'doctor'].map((r) => (
                            <label key={r} className="flex-1 cursor-pointer relative z-10">
                                <input
                                    type="radio" name="role" value={r} className="peer hidden"
                                    checked={role === r} onChange={() => setRole(r)}
                                />
                                <div className="py-2.5 text-center text-[13px] font-bold rounded-lg transition-all peer-checked:bg-white dark:peer-checked:bg-slate-700 peer-checked:text-primary peer-checked:shadow-sm text-slate-500 dark:text-slate-400">
                                    {isRtl 
                                        ? (r === 'student' ? 'طالب' : r === 'admin' ? 'مسؤول' : r === 'super' ? 'النظام' : 'دكتور') 
                                        : (r.charAt(0).toUpperCase() + r.slice(1))}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest px-1">
                            {isRtl ? 'البريد الإلكتروني' : 'Email Address'}
                        </label>
                        <div className="relative group">
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-colors group-focus-within:text-primary ${isRtl ? 'right-4' : 'left-4'}`}>
                                mail
                            </span>
                            <input
                                id="email" type="email" required
                                placeholder="name@university.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full py-3 h-12 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium shadow-sm placeholder:text-slate-400 dark:text-white ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center px-1">
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest" htmlFor="password">
                                {isRtl ? 'كلمة المرور' : 'Password'}
                            </label>
                            <Link to="/forgot-password" className="text-xs font-bold text-primary hover:text-primary/80 transition-colors">
                                {isRtl ? 'نسيت؟' : 'Forgot?'}
                            </Link>
                        </div>
                        <div className="relative group">
                            <span className={`material-symbols-outlined absolute top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-colors group-focus-within:text-primary ${isRtl ? 'right-4' : 'left-4'}`}>
                                lock
                            </span>
                            <input
                                id="password" type={showPassword ? 'text' : 'password'} required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`w-full py-3 h-12 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-medium px-12 shadow-sm placeholder:text-slate-400 dark:text-white`}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 dark:hover:text-slate-200 dark:hover:bg-slate-700/50 transition-all ${isRtl ? 'left-2' : 'right-2'}`}>
                                <span className="material-symbols-outlined text-lg">{showPassword ? 'visibility_off' : 'visibility'}</span>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl text-center flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-base">error</span>
                            {isRtl ? 'بيانات الاعتماد غير صالحة' : error}
                        </div>
                    )}

                    <div className="flex items-center gap-2 pt-1 px-1">
                        <div className="relative flex items-center">
                            <input type="checkbox" id="remember" className="peer w-4 h-4 opacity-0 absolute cursor-pointer z-10" />
                            <div className="w-4 h-4 rounded border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center peer-checked:bg-primary peer-checked:border-primary transition-colors bg-white dark:bg-slate-800">
                                <span className="material-symbols-outlined text-white text-[12px] font-black opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                            </div>
                        </div>
                        <label htmlFor="remember" className="text-xs font-bold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                            {isRtl ? 'الاحتفاظ بتسجيل الدخول' : 'Keep me signed in'}
                        </label>
                    </div>

                    <button type="submit" className="w-full mt-4 bg-gradient-to-r from-primary to-amber-500 text-white font-black text-base py-3 h-12 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden">
                        <span className="relative z-10">{isRtl ? 'تسجيل الدخول' : 'Sign In'}</span>
                        <span className={`material-symbols-outlined text-xl relative z-10 group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform duration-300 ${isRtl ? 'rotate-180' : ''}`}>arrow_forward</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    </button>
                </form>

                <div className="mt-6 text-center pt-5 border-t border-slate-200/50 dark:border-slate-700/50">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">
                        {isRtl ? 'ليس لديك حساب؟ ' : 'Don\'t have an account? '}
                        <Link to="/register" className="text-primary hover:text-amber-500 transition-colors inline-flex items-center gap-1 group">
                            <span>{isRtl ? 'سجل الآن' : 'Register Now'}</span>
                            <span className={`material-symbols-outlined text-xs group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform ${isRtl ? 'rotate-180' : ''}`}>arrow_forward</span>
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
