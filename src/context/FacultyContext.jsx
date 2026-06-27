import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const FacultyContext = createContext(null);

export const FacultyProvider = ({ children }) => {
    const [facultyList, setFacultyList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchFaculty = useCallback(async () => {
        setIsLoading(true);
        try {
            const { data: profilesData, error: profilesError } = await supabase
                .from('profiles')
                .select('id, name, email, major, college_id, department_id, bio, office_hours, publications, created_at, avatar_url, specialization, languages, cv, portfolio, colleges, joined_year');
            
            if (profilesError) throw profilesError;

            // Fetch staff to get the correct role/role_ar strings and statuses
            const { data: staffData, error: staffError } = await supabase
                .from('staff')
                .select('email, role, role_ar');
            
            // Map the DB fields to the format expected by the frontend
            const mappedData = profilesData.map(doc => {
                const staffRecord = staffData?.find(s => s.email === doc.email);
                return {
                    id: doc.id,
                    name: doc.name,
                    email: doc.email,
                    department: doc.department_id || doc.major || 'Computer Science', // Fallback
                    collegeId: doc.college_id || 'cs-ai',
                    bio: doc.bio || 'Faculty member at Sadat University.',
                    officeHours: doc.office_hours || 'Mon, Wed 10:00 AM - 12:00 PM',
                    publications: doc.publications || '0',
                    role: staffRecord?.role || '', 
                    roleAr: staffRecord?.role_ar || '',
                    image: doc.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0D8ABC&color=fff&size=200`,
                    joined: doc.joined_year || new Date(doc.created_at).getFullYear().toString(),
                    specialization: doc.specialization || '',
                    languages: doc.languages || [],
                    cv: doc.cv || '',
                    portfolio: doc.portfolio || '',
                    colleges: doc.colleges || []
                };
            });

            // Only include teaching staff (doctor, assistant, professor, dean, head) and explicitly exclude admins/students
            const facultyRoles = ['doctor', 'assistant', 'professor', 'dean', 'head', 'prof'];
            const facultyOnly = mappedData.filter(f => {
                const r = (f.role || '').toLowerCase();
                const rAr = (f.roleAr || '').toLowerCase();
                
                const isTeachingRole = facultyRoles.some(role => r.includes(role)) || 
                                       ['دكتور', 'أستاذ', 'معيد', 'عميد', 'رئيس'].some(arRole => rAr.includes(arRole));
                
                const isAdminOrStudent = r.includes('admin') || r.includes('student') || rAr.includes('أدمن') || rAr.includes('طالب') || rAr.includes('مسؤول');
                
                return isTeachingRole && !isAdminOrStudent;
            });

            setFacultyList(facultyOnly);
        } catch (error) {
            console.error('Error fetching faculty:', error.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFaculty();
    }, [fetchFaculty]);

    const updateFaculty = async (id, updatedData) => {
        // Map frontend fields back to DB fields
        const payload = {};
        if (updatedData.name) payload.name = updatedData.name;
        if (updatedData.bio) payload.bio = updatedData.bio;
        if (updatedData.officeHours) payload.office_hours = updatedData.officeHours;
        if (updatedData.publications) payload.publications = updatedData.publications;
        if (updatedData.specialization !== undefined) payload.specialization = updatedData.specialization;
        if (updatedData.languages !== undefined) payload.languages = updatedData.languages;
        if (updatedData.cv !== undefined) payload.cv = updatedData.cv;
        if (updatedData.portfolio !== undefined) payload.portfolio = updatedData.portfolio;
        if (updatedData.colleges !== undefined) payload.colleges = updatedData.colleges;
        if (updatedData.joined !== undefined) payload.joined_year = updatedData.joined;
        if (updatedData.image !== undefined && updatedData.image !== '') payload.avatar_url = updatedData.image;
        
        try {
            const { error } = await supabase.from('profiles').update(payload).eq('id', id);
            if (!error) {
                fetchFaculty();
            }
        } catch(err) {
            console.error('Error updating faculty:', err);
        }
    };

    const addFaculty = async (newFaculty) => {
        // Handled by Admin Dashboard creating a user, we just refresh
        fetchFaculty();
    };

    const deleteFaculty = async (id) => {
        // Typically only super admins can delete users. We just refresh here.
        fetchFaculty();
    };

    const updateOwnProfile = async (id, updatedData) => {
        await updateFaculty(id, updatedData);
    };

    return (
        <FacultyContext.Provider value={{ facultyList, isLoading, updateFaculty, updateOwnProfile, addFaculty, deleteFaculty, refreshFaculty: fetchFaculty }}>
            {children}
        </FacultyContext.Provider>
    );
};

export const useFacultyContext = () => {
    const context = useContext(FacultyContext);
    if (!context) {
        throw new Error('useFacultyContext must be used within a FacultyProvider');
    }
    return context;
};
