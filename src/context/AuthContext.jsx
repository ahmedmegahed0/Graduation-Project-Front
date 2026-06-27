import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userRole, setUserRole] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const initializeAuth = async () => {
            try {
                const { data: { session }, error } = await supabase.auth.getSession();
                if (error) throw error;
                
                if (session?.user) {
                    await fetchProfile(session.user);
                } else {
                    if (mounted) setIsLoading(false);
                }
            } catch (err) {
                console.error("Auth initialization error:", err);
                if (mounted) setIsLoading(false);
            }
        };

        initializeAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (_event === 'INITIAL_SESSION') return;
            
            if (session?.user) {
                // If we already have the user loaded, don't fetch again unless ID changed
                setUser(prev => {
                    if (prev?.id !== session.user.id) {
                        fetchProfile(session.user);
                    }
                    return prev;
                });
            } else {
                setUser(null);
                setUserRole(null);
                setIsLoading(false);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const fetchProfile = async (authUser) => {
        try {
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', authUser.id)
                .single();
            
            if (error) throw error;

            setUser({ ...authUser, ...profile });
            setUserRole(profile.role === 'super-admin' ? 'SUPER_ADMIN' : profile.role);
        } catch (error) {
            console.error('Error fetching profile:', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const loginWithSupabase = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            return { success: false, message: error.message };
        }
        return { success: true, user: data.user };
    };

    const registerStudent = async (email, password, name, collegeId) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name: name,
                    role: 'student',
                }
            }
        });
        if (error) {
            console.error('Registration Error:', error);
            return { success: false, message: error.message || JSON.stringify(error) };
        }
        
        // Note: the handle_new_user trigger in the DB will automatically create the profile.
        // We just need to update the college_id on the newly created profile.
        if (data.user) {
            await supabase.from('profiles').update({ college_id: collegeId }).eq('id', data.user.id);
        }

        return { success: true, user: data.user };
    };

    const loginStudent = useCallback((email, password) => loginWithSupabase(email, password), []);
    const loginAdmin = useCallback((email, password) => loginWithSupabase(email, password), []);
    const loginDoctor = useCallback((email, password) => loginWithSupabase(email, password), []);

    const resetPassword = useCallback(async (email) => {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) {
            return { success: false, message: error.message };
        }
        return { success: true };
    }, []);

    const updatePassword = useCallback(async (newPassword) => {
        const { error } = await supabase.auth.updateUser({
            password: newPassword
        });
        if (error) {
            return { success: false, message: error.message };
        }
        return { success: true };
    }, []);

    const logout = useCallback(async () => {
        await supabase.auth.signOut();
        setUser(null);
        setUserRole(null);
    }, []);

    const isAuthenticated = !!user;
    const isStudent = userRole === 'student';
    const isAdmin = userRole === 'admin';
    const isSuperAdmin = userRole === 'SUPER_ADMIN';
    const isDoctor = userRole === 'doctor';

    const displayName = user?.name || user?.email?.split('@')[0] || 'User';
    const avatar = user?.avatar || null;
    const currentCollegeId = user?.college_id || null;

    return (
        <AuthContext.Provider value={{
            user,
            userRole,
            isLoading,
            isAuthenticated,
            isStudent,
            isAdmin,
            isSuperAdmin,
            isDoctor,
            displayName,
            avatar,
            currentCollegeId,
            registerStudent,
            loginStudent,
            loginAdmin,
            loginDoctor,
            resetPassword,
            updatePassword,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
