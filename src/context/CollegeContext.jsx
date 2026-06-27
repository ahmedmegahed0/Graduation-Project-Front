import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const CollegeContext = createContext(null);

export const CollegeProvider = ({ children }) => {
    const [colleges, setColleges] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    const fetchColleges = useCallback(async () => {
        setIsLoading(true);
        try {
            const { data: collegesData, error: colError } = await supabase.from('colleges').select('*');
            const { data: deptsData, error: deptError } = await supabase.from('departments').select('*');
            const { data: progsData, error: progError } = await supabase.from('programs').select('*');
            const { data: staffData, error: staffError } = await supabase.from('staff').select('*');

            if (colError || deptError || progError || staffError) {
                console.error("Error fetching data", colError, deptError, progError, staffError);
                return;
            }

            const collegesMap = {};
            collegesData.forEach(c => {
                collegesMap[c.id] = {
                    ...c,
                    nameAr: c.name_ar,
                    deanSection: {
                        name: c.dean_name,
                        nameAr: c.dean_name_ar,
                        message: c.dean_message,
                        messageAr: c.dean_message_ar,
                        image: c.dean_image
                    },
                    collegeLink: c.college_link,
                    ibnAlHaithamLink: c.ibn_al_haitham_link,
                    departments: deptsData.filter(d => d.college_id === c.id).map(d => ({...d, nameAr: d.name_ar, descriptionAr: d.description_ar})),
                    programs: progsData.filter(p => p.college_id === c.id).map(p => ({...p, nameAr: p.name_ar, descriptionAr: p.description_ar})),
                    staff: staffData.filter(s => s.college_id === c.id).map(s => ({...s, nameAr: s.name_ar, roleAr: s.role_ar}))
                };
            });
            setColleges(collegesMap);
        } catch (err) {
            console.error('Failed to fetch colleges:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchColleges();
    }, [fetchColleges]);

    // Local state updater helper
    const updateLocalSection = (collegeId, sectionName, updater) => {
        setColleges(prev => {
            const college = prev[collegeId];
            if (!college) return prev;
            return {
                ...prev,
                [collegeId]: { ...college, [sectionName]: updater(college[sectionName] || []) }
            };
        });
    };

    // --- Colleges ---
    const addCollege = async (college) => {
        const payload = { id: college.id, name: college.name, name_ar: college.nameAr };
        const { error } = await supabase.from('colleges').insert([payload]);
        if (!error) fetchColleges();
    };

    const updateCollege = async (id, updatedData) => {
        const payload = {};
        if (updatedData.name !== undefined) payload.name = updatedData.name;
        if (updatedData.nameAr !== undefined) payload.name_ar = updatedData.nameAr;
        if (updatedData.collegeLink !== undefined) payload.college_link = updatedData.collegeLink;
        if (updatedData.ibnAlHaithamLink !== undefined) payload.ibn_al_haitham_link = updatedData.ibnAlHaithamLink;
        const { error } = await supabase.from('colleges').update(payload).eq('id', id);
        if (error) {
            console.error('Error updating college:', error);
            return { success: false, error: error.message };
        }
        fetchColleges();
        return { success: true };
    };

    const deleteCollege = async (id) => {
        const { error } = await supabase.from('colleges').delete().eq('id', id);
        if (error) {
            console.error('Error deleting college:', error);
            throw new Error(error.message);
        }
        fetchColleges();
    };

    // --- Departments ---
    const addDepartment = async (collegeId, newDept) => {
        const newId = Date.now().toString();
        const payload = { id: newId, college_id: collegeId, name: newDept.name, name_ar: newDept.nameAr, description: newDept.description, description_ar: newDept.descriptionAr, icon: newDept.icon };
        const { error } = await supabase.from('departments').insert([payload]);
        if (!error) fetchColleges();
    };
    const updateDepartment = async (collegeId, deptId, updatedData) => {
        const payload = {};
        if (updatedData.name) payload.name = updatedData.name;
        if (updatedData.nameAr) payload.name_ar = updatedData.nameAr;
        if (updatedData.description) payload.description = updatedData.description;
        if (updatedData.descriptionAr) payload.description_ar = updatedData.descriptionAr;
        if (updatedData.icon) payload.icon = updatedData.icon;
        const { error } = await supabase.from('departments').update(payload).eq('id', deptId);
        if (!error) fetchColleges();
    };
    const deleteDepartment = async (collegeId, deptId) => {
        const { error } = await supabase.from('departments').delete().eq('id', deptId);
        if (error) {
            console.error('Error deleting department:', error);
            throw new Error(error.message);
        }
        fetchColleges();
    };

    // --- Programs ---
    const addProgram = async (collegeId, newProg) => {
        const newId = Date.now().toString();
        const payload = { id: newId, college_id: collegeId, name: newProg.name, name_ar: newProg.nameAr, description: newProg.description, description_ar: newProg.descriptionAr };
        const { error } = await supabase.from('programs').insert([payload]);
        if (!error) fetchColleges();
    };
    const updateProgram = async (collegeId, progId, updatedData) => {
        const payload = {};
        if (updatedData.name) payload.name = updatedData.name;
        if (updatedData.nameAr) payload.name_ar = updatedData.nameAr;
        if (updatedData.description) payload.description = updatedData.description;
        if (updatedData.descriptionAr) payload.description_ar = updatedData.descriptionAr;
        const { error } = await supabase.from('programs').update(payload).eq('id', progId);
        if (!error) fetchColleges();
    };
    const deleteProgram = async (collegeId, progId) => {
        const { error } = await supabase.from('programs').delete().eq('id', progId);
        if (error) {
            console.error('Error deleting program:', error);
            throw new Error(error.message);
        }
        fetchColleges();
    };

    // --- Staff ---
    const addStaff = async (collegeId, newStaff) => {
        // If password is provided, create an auth user for this doctor/staff
        if (newStaff.password && newStaff.email) {
            const { error: rpcError } = await supabase.rpc('create_doctor_user', {
                doctor_email: newStaff.email,
                doctor_password: newStaff.password,
                doctor_name: newStaff.name || newStaff.nameAr,
                doctor_college_id: collegeId,
                doctor_department_id: newStaff.departmentId || null
            });
            if (rpcError) {
                console.error('Error creating doctor auth account:', rpcError);
                alert('Failed to create login account: ' + rpcError.message);
                // We might still want to proceed to add them to staff, or we could return early.
                // Let's proceed to add them to the staff directory anyway.
            }
        }

        const newId = Date.now().toString();
        const payload = { 
            id: newId, 
            college_id: collegeId, 
            department_id: newStaff.departmentId || null, 
            name: newStaff.name, 
            name_ar: newStaff.nameAr, 
            role: newStaff.role, 
            role_ar: newStaff.roleAr, 
            email: newStaff.email, 
            status: newStaff.status 
        };
        const { error } = await supabase.from('staff').insert([payload]);
        if (error) {
            console.error('Error inserting into staff table:', error);
            alert('Failed to add staff member: ' + error.message);
        } else {
            fetchColleges();
        }
    };
    const updateStaff = async (collegeId, staffId, updatedData) => {
        const payload = {};
        if (updatedData.name) payload.name = updatedData.name;
        if (updatedData.nameAr) payload.name_ar = updatedData.nameAr;
        if (updatedData.role) payload.role = updatedData.role;
        if (updatedData.roleAr) payload.role_ar = updatedData.roleAr;
        if (updatedData.email) payload.email = updatedData.email;
        if (updatedData.status) payload.status = updatedData.status;
        const { error } = await supabase.from('staff').update(payload).eq('id', staffId);
        if (!error) fetchColleges();
    };
    const deleteStaff = async (collegeId, staffId) => {
        const { error } = await supabase.from('staff').delete().eq('id', staffId);
        if (error) {
            console.error('Error deleting staff:', error);
            throw new Error(error.message);
        }
        fetchColleges();
    };

    // --- Dean Section ---
    const updateDeanSection = async (collegeId, updatedData) => {
        const payload = {};
        if (updatedData.name) payload.dean_name = updatedData.name;
        if (updatedData.nameAr) payload.dean_name_ar = updatedData.nameAr;
        if (updatedData.message) payload.dean_message = updatedData.message;
        if (updatedData.messageAr) payload.dean_message_ar = updatedData.messageAr;
        if (updatedData.image) payload.dean_image = updatedData.image;
        const { error } = await supabase.from('colleges').update(payload).eq('id', collegeId);
        if (!error) fetchColleges();
    };

    return (
        <CollegeContext.Provider value={{
            colleges,
            isLoading,
            addCollege,
            updateCollege,
            deleteCollege,
            addDepartment,
            updateDepartment,
            deleteDepartment,
            addProgram,
            updateProgram,
            deleteProgram,
            addStaff,
            updateStaff,
            deleteStaff,
            updateDeanSection,
            refreshData: fetchColleges
        }}>
            {children}
        </CollegeContext.Provider>
    );
};

export const useCollegeContext = () => {
    const context = useContext(CollegeContext);
    if (!context) {
        throw new Error('useCollegeContext must be used within a CollegeProvider');
    }
    return context;
};
