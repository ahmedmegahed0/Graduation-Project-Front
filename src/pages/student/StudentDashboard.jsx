import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCollegeContext } from '../../context/CollegeContext';
import { supabase } from '../../lib/supabase';

export default function StudentDashboard() {
  const { user, logout, currentCollegeId } = useAuth();
  const { colleges } = useCollegeContext();
  const navigate = useNavigate();

  const college = colleges[currentCollegeId] || {};

  // Real profile data from DB
  const [profile, setProfile] = useState({ name: '', avatar_url: '', email: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return;
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('name, avatar_url, email')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        setProfile(data || {});
      } catch (err) {
        console.error('Error loading profile:', err.message);
        setProfile({ name: user.name || '', email: user.email || '', avatar_url: '' });
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const displayName = profile.name || user?.name || 'Student';
  const firstName = displayName.split(' ')[0];
  const avatarUrl = profile.avatar_url;

  return (
    <div className="bg-[#f5f7f8] dark:bg-[#0f1723] text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <div className="flex min-h-screen">
        <aside className="w-72 bg-white dark:bg-slate-900 border-r border-primary/10 flex flex-col justify-between p-6 h-screen sticky top-0">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="size-10 rounded-xl bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-slate-900 dark:text-slate-100 text-sm font-bold leading-tight">Sadat Smart</h1>
                  <p className="text-primary text-xs font-medium uppercase tracking-wider">Student Portal</p>
                </div>
              </Link>
            </div>
            <nav className="flex flex-col gap-1">
              <Link to="/student/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white shadow-md shadow-primary/20 transition-all">
                <span className="material-symbols-outlined">dashboard</span>
                <span className="text-sm font-medium">Dashboard</span>
              </Link>
              <Link to="/student/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">person</span>
                <span className="text-sm font-medium">Profile</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all text-left w-full mt-auto">
                <span className="material-symbols-outlined">logout</span>
                <span className="text-sm font-medium">Sign out</span>
              </button>
            </nav>
          </div>
          <div className="flex flex-col gap-4 border-t border-primary/5 pt-6">
            <div className="flex items-center gap-3 px-2">
              {avatarUrl ? (
                <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: `url('${avatarUrl}')` }}></div>
              ) : (
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                  <span className="material-symbols-outlined text-primary text-lg">person</span>
                </div>
              )}
              <div className="flex flex-col truncate">
                <p className="text-sm font-bold truncate">{displayName}</p>
                <p className="text-xs text-slate-500 truncate">{profile.email || user?.email || ''}</p>
              </div>
            </div>
            <Link to="/student/profile" className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg py-2.5 text-sm font-bold shadow-lg shadow-primary/20 transition-all block text-center">
              View Profile
            </Link>
          </div>
        </aside>

        <main className="flex-1 p-8 lg:p-12 max-w-6xl mx-auto">
          <section className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="max-w-2xl">
              <h2 className="text-slate-900 dark:text-slate-100 text-5xl font-black tracking-tight mb-3">Welcome back, {firstName}!</h2>
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">rocket_launch</span>
              Quick Access
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative overflow-hidden group rounded-3xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col min-h-[340px]">
                <div className="h-44 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDOB6VaHmTMRlMzqujPekd3kwgTifpwkjwJksjnK9_CmQ1hLp679ki1_483fntyeAxVzN336j5gd3kUpNj3HCGdYV6KcTmm4e9JEEuOHVKqWTHzmxDq5ZAmhOHdD6qJvGS4kSd1xsGboJ9UTgbB3AowRky09TUUHAt6cgqpmStFe5WZWgnPAM-O61yxMhfCvUHWEVrqReemZC_Dn4_SxAm701OW_sshS_F5OiZv6T8VVZq_6Jt2En-mzvkehX9BcrH-BKSRo_bD1rYy')" }}></div>
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Ibn Al-Haytham System</h4>
                    <p className="text-slate-500 dark:text-slate-400">Access the primary academic management system for course registration and official transcripts.</p>
                  </div>
                  <div className="flex justify-end mt-4">
                    <a 
                      href={college?.ibnAlHaithamLink || '#'} 
                      target="_blank" rel="noreferrer"
                      onClick={(e) => {
                          if (!college?.ibnAlHaithamLink) {
                              e.preventDefault();
                              alert('رابط ابن الهيثم غير متوفر حالياً. يرجى مراجعة إدارة الكلية.');
                          }
                      }}
                      className="bg-primary/5 hover:bg-primary/10 text-primary px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold transition-colors"
                    >
                      Open System <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden group rounded-3xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col min-h-[340px]">
                <div className="h-44 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD9CPM0lpzYnMUQXdd9Cr4PKEUXu9ICaZt3RH-mGxtx5JclJ32MscF_9_QLZCCz0KAMXtmbFCJgx4xHpzkhxbjeChwtB5T29N2x8RcS4OoilGKKI0t7ySZRemDV8LxBvl_SP5qeeOlC2Pows9GbFFbztz7xFw_XzYpA_oiNSzSyLv6u65NrSBPXzeZhF_EZQn6xfYkaVHV50M0PWPzdZOrPqugLQ0qIDozGRGjIm0oeymKwJokj3BB1xlPll0RlEO_Po6lGo8LisymX')" }}></div>
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">College Website</h4>
                    <p className="text-slate-500 dark:text-slate-400">Visit the official college website for more details and news.</p>
                  </div>
                  <div className="flex justify-end mt-4">
                    <a 
                      href={college?.collegeLink || '#'} 
                      target="_blank" rel="noreferrer"
                      onClick={(e) => {
                          if (!college?.collegeLink) {
                              e.preventDefault();
                              alert('رابط الكلية غير متوفر حالياً. يرجى مراجعة إدارة الكلية.');
                          }
                      }}
                      className="bg-primary/5 hover:bg-primary/10 text-primary px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold transition-colors"
                    >
                      Go to College <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
