import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

export default function StudentProfile() {
  const { user } = useAuth();

  // Profile state - loaded from DB
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ text: '', type: '' });

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState({ text: '', type: '' });
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const fileInputRef = useRef(null);
  const uploadBtnRef = useRef(null);

  // Load profile from DB on mount
  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return;
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('name, email, phone, avatar_url')
          .eq('id', user.id)
          .single();

        if (error) throw error;

        setName(data.name || '');
        setEmail(data.email || user.email || '');
        setPhone(data.phone || '');
        setAvatarUrl(data.avatar_url || '');
      } catch (err) {
        console.error('Error loading profile:', err.message);
        // Fallback to auth user data
        setName(user.name || '');
        setEmail(user.email || '');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  // Upload avatar to Supabase Storage
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate
    if (!file.type.startsWith('image/')) {
      setProfileMessage({ text: 'Please select an image file.', type: 'error' });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setProfileMessage({ text: 'Image must be under 2MB.', type: 'error' });
      return;
    }

    setUploadingAvatar(true);
    setProfileMessage({ text: '', type: '' });

    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `${user.id}/avatar.${fileExt}`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      const publicUrl = urlData.publicUrl + '?t=' + Date.now(); // cache bust

      // Save URL to profile
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      setAvatarUrl(publicUrl);
      setProfileMessage({ text: 'Photo updated successfully!', type: 'success' });
    } catch (err) {
      console.error('Avatar upload error:', err);
      setProfileMessage({ text: `Upload failed: ${err.message}`, type: 'error' });
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Save profile changes to DB
  const handleSave = async () => {
    setSaving(true);
    setProfileMessage({ text: '', type: '' });

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          name: name,
          phone: phone,
        })
        .eq('id', user.id);

      if (error) throw error;

      setProfileMessage({ text: 'Profile saved successfully!', type: 'success' });
    } catch (err) {
      setProfileMessage({ text: `Error: ${err.message}`, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  // Update password via Supabase Auth
  const handleUpdatePassword = async () => {
    setPasswordMessage({ text: '', type: '' });

    if (!newPassword) {
      setPasswordMessage({ text: 'Please enter a new password.', type: 'error' });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordMessage({ text: 'Password must be at least 8 characters.', type: 'error' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ text: 'Passwords do not match.', type: 'error' });
      return;
    }

    setUpdatingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      setPasswordMessage({ text: 'Password updated successfully!', type: 'success' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPasswordMessage({ text: `Error: ${err.message}`, type: 'error' });
    } finally {
      setUpdatingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#f5f7f8] dark:bg-[#101722] min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-primary">
          <span className="material-symbols-outlined animate-spin text-5xl">progress_activity</span>
          <p className="text-sm font-bold text-slate-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f7f8] dark:bg-[#101722] text-slate-900 dark:text-slate-100 antialiased min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          {/* Header Section */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 lg:px-40 py-3">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 text-primary">
                <span className="material-symbols-outlined text-3xl">school</span>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Sadat Smart University</h2>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 px-6 lg:px-40 py-8">
            <div className="flex items-center gap-2 mb-8 text-sm">
              <Link className="text-slate-500 hover:text-primary transition-colors" to="/student/dashboard">Home</Link>
              <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>
              <span className="text-primary font-medium">Student Profile</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Profile Card */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
                  <div className="relative group">
                    <div className="h-40 w-40 rounded-full border-4 border-primary/10 p-1">
                      {avatarUrl ? (
                        <img alt="Student" className="h-full w-full rounded-full object-cover" src={avatarUrl} />
                      ) : (
                        <div className="h-full w-full rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-5xl text-primary">person</span>
                        </div>
                      )}
                    </div>
                    {uploadingAvatar && (
                      <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined animate-spin text-3xl text-white">progress_activity</span>
                      </div>
                    )}
                    <label className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full cursor-pointer shadow-lg hover:bg-primary/90 transition-transform hover:scale-105">
                      <span className="material-symbols-outlined text-sm">photo_camera</span>
                      <input className="hidden" type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} />
                    </label>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">{name || 'Student'}</h3>
                  <p className="text-slate-500 text-sm mt-1">{email}</p>
                  <label
                    ref={uploadBtnRef}
                    className="mt-8 w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer text-center block"
                  >
                    {uploadingAvatar ? 'Uploading...' : 'Upload New Photo'}
                    <input className="hidden" type="file" accept="image/*" onChange={handleImageChange} />
                  </label>
                </div>
              </div>

              {/* Right Column: Forms Section */}
              <div className="lg:col-span-8 space-y-8">
                <section className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <span className="material-symbols-outlined text-primary">person</span>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Personal Information</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Username</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <span className="material-symbols-outlined text-sm">alternate_email</span>
                        </div>
                        <input className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 cursor-not-allowed text-sm focus:ring-0" readOnly type="text" value={email.split('@')[0]} />
                      </div>
                      <p className="text-[11px] text-slate-400 italic">Usernames are assigned by administration and cannot be changed.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <span className="material-symbols-outlined text-sm">badge</span>
                        </div>
                        <input value={name} onChange={e => setName(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" type="text" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">University Email</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <span className="material-symbols-outlined text-sm">mail</span>
                        </div>
                        <input value={email} readOnly className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 cursor-not-allowed text-sm" type="email" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <span className="material-symbols-outlined text-sm">call</span>
                        </div>
                        <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" type="tel" placeholder="e.g. 01012345678" />
                      </div>
                    </div>
                  </div>

                  {/* Profile message */}
                  {profileMessage.text && (
                    <div className={`mt-4 flex items-center gap-2 p-3 rounded-lg text-sm font-bold ${profileMessage.type === 'success' ? 'bg-green-50 dark:bg-green-500/10 text-green-600' : 'bg-red-50 dark:bg-red-500/10 text-red-500'}`}>
                      <span className="material-symbols-outlined text-sm">{profileMessage.type === 'success' ? 'check_circle' : 'error'}</span>
                      {profileMessage.text}
                    </div>
                  )}

                  <div className="mt-8 flex justify-end">
                    <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50">
                      {saving ? 'Saving...' : 'Save Profile Changes'}
                    </button>
                  </div>
                </section>

                <section className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <span className="material-symbols-outlined text-primary">lock_reset</span>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Secure Password</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Current Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined text-sm">key</span>
                          </div>
                          <input value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary/20" placeholder="Enter current password" type="password" />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        <span className="material-symbols-outlined text-[14px] align-middle mr-1">info</span>
                        Regularly changing your password helps keep your student record secure.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">New Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined text-sm">lock</span>
                          </div>
                          <input value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary/20" placeholder="Min 8 characters" type="password" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Confirm New Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined text-sm">verified_user</span>
                          </div>
                          <input value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary/20" placeholder="Repeat new password" type="password" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Password message */}
                  {passwordMessage.text && (
                    <div className={`mt-4 flex items-center gap-2 p-3 rounded-lg text-sm font-bold ${passwordMessage.type === 'success' ? 'bg-green-50 dark:bg-green-500/10 text-green-600' : 'bg-red-50 dark:bg-red-500/10 text-red-500'}`}>
                      <span className="material-symbols-outlined text-sm">{passwordMessage.type === 'success' ? 'check_circle' : 'error'}</span>
                      {passwordMessage.text}
                    </div>
                  )}

                  <div className="mt-8 flex justify-end">
                    <button onClick={handleUpdatePassword} disabled={updatingPassword} className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-bold text-sm hover:opacity-90 transition-all active:scale-95 disabled:opacity-50">
                      {updatingPassword ? 'Updating...' : 'Update Password'}
                    </button>
                  </div>
                </section>
              </div>
            </div>
          </main>

          <footer className="mt-12 px-6 lg:px-40 py-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="material-symbols-outlined text-lg">copyright</span>
                <span>2024 Sadat Smart University. All rights reserved.</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
