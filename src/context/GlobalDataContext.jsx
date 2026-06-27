import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const GlobalDataContext = createContext(null);

export const GlobalDataProvider = ({ children }) => {
    const [globalData, setGlobalData] = useState({
        rankings: [], universities: [], homeContent: {}, news: [], 
        president: {}, vicePresidents: [], media: [], settings: {}, admins: [], centers: [], events: [], centerCategories: [],
        studentProjects: []
    });
    const [isLoading, setIsLoading] = useState(true);

    const fetchGlobalData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [
                { data: news },
                { data: media },
                { data: universities },
                { data: centers },
                { data: rankings },
                { data: siteSettings },
                { data: profiles },
                { data: events },
                { data: studentProjects }
            ] = await Promise.all([
                supabase.from('news').select('*').order('date', { ascending: false }),
                supabase.from('media').select('*').order('date', { ascending: false }),
                supabase.from('universities').select('*'),
                supabase.from('centers').select('*'),
                supabase.from('rankings').select('*'),
                supabase.from('site_settings').select('*'),
                supabase.from('profiles').select('*').in('role', ['admin', 'super-admin']),
                supabase.from('events').select('*').order('date', { ascending: true }),
                supabase.from('student_projects').select('*').order('created_at', { ascending: false })
            ]);

            const settingsMap = {};
            if (siteSettings) {
                siteSettings.forEach(s => { settingsMap[s.key] = s.value; });
            }

            // Map DB snake_case to frontend camelCase
            setGlobalData({
                news: (news || []).map(n => ({ ...n, titleEn: n.title_en, titleAr: n.title_ar, summaryEn: n.summary_en, summaryAr: n.summary_ar })),
                media: media || [],
                universities: (universities || []).map(u => ({ 
                    ...u, 
                    nameEn: u.name_en, 
                    nameAr: u.name_ar, 
                    locationEn: u.location_en, 
                    locationAr: u.location_ar, 
                    descriptionEn: u.description_en, 
                    descriptionAr: u.description_ar, 
                    category: u.type,
                    link: u.link,
                    students: u.students,
                    icon: u.icon,
                    accreditationEn: u.accreditation_en,
                    accreditationAr: u.accreditation_ar,
                    overviewEn: u.overview_en,
                    overviewAr: u.overview_ar
                })),
                centers: (centers || []).map(c => ({ 
                    ...c, 
                    nameEn: c.name_en, 
                    nameAr: c.name_ar, 
                    descriptionEn: c.description_en, 
                    descriptionAr: c.description_ar, 
                    managerNameEn: c.manager_name_en, 
                    managerNameAr: c.manager_name_ar, 
                    category: c.category,
                    visionAr: c.vision_ar || c.vision,
                    visionEn: c.vision_en,
                    missionAr: c.mission_ar || c.mission,
                    missionEn: c.mission_en,
                    servicesAr: c.services_ar || c.services || [],
                    servicesEn: c.services_en || [],
                    stats: c.stats || { members: 0, courses: 0, rating: 0 },
                    contact: c.contact || { phone: '', email: '', location: '' },
                    officialUrl: c.official_url || ''
                })),
                rankings: (rankings || []).map(r => ({ 
                    ...r, 
                    titleEn: r.title_en, 
                    titleAr: r.title_ar,
                    breadcrumb: r.breadcrumb,
                    subtitle: r.subtitle,
                    bgImage: r.bg_image,
                    logoImage: r.logo_image,
                    aboutText: r.about_text || [],
                    achievements: r.achievements || [],
                    stats: r.stats || [],
                    reportUrl: r.report_url,
                    methodologyUrl: r.methodology_url
                })),
                homeContent: settingsMap['home_content'] || {},
                president: settingsMap['president_info'] || {},
                vicePresidents: settingsMap['vice_presidents'] || [],
                settings: settingsMap['settings'] || {},
                centerCategories: settingsMap['center_categories'] || [...new Set((centers || []).map(c => c.category).filter(Boolean))],
                admins: (profiles || []).map(p => ({ id: p.id, nameEn: p.name, nameAr: p.name, email: p.email, role: p.role === 'super-admin' ? 'SUPER_ADMIN' : 'admin', collegeId: p.college_id })),
                events: (events || []).map(e => ({ id: e.id, titleEn: e.title_en, titleAr: e.title_ar, date: e.date, time: e.time, locationEn: e.location_en, locationAr: e.location_ar, image: e.image })),
                studentProjects: (studentProjects || []).map(p => ({
                    id: p.id,
                    titleEn: p.title_en,
                    titleAr: p.title_ar,
                    descriptionEn: p.description_en,
                    descriptionAr: p.description_ar,
                    collegeEn: p.college_en,
                    collegeAr: p.college_ar,
                    image: p.image
                }))
            });
        } catch (err) {
            console.error('Failed to fetch global data:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGlobalData();
    }, [fetchGlobalData]);

    const updateSiteSetting = async (key, value) => {
        const { error } = await supabase.from('site_settings').upsert({ key, value });
        if (error) {
            console.error('Supabase upsert error:', error);
            throw new Error(error.message);
        } else {
            fetchGlobalData();
        }
    };

    // --- HOME CONTENT ---
    const updateHomeContent = (newContent) => updateSiteSetting('home_content', newContent);

    // --- NEWS ---
    const addNews = async (newsItem) => {
        const payload = { id: Date.now().toString(), title_en: newsItem.titleEn, title_ar: newsItem.titleAr, summary_en: newsItem.summaryEn, summary_ar: newsItem.summaryAr, date: newsItem.date, image: newsItem.image };
        const { error } = await supabase.from('news').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateNews = async (id, updatedNews) => {
        const payload = { title_en: updatedNews.titleEn, title_ar: updatedNews.titleAr, summary_en: updatedNews.summaryEn, summary_ar: updatedNews.summaryAr, date: updatedNews.date, image: updatedNews.image };
        const { error } = await supabase.from('news').update(payload).eq('id', id);
        if (!error) fetchGlobalData();
    };
    const deleteNews = async (id) => {
        const { error } = await supabase.from('news').delete().eq('id', id);
        if (error) {
            console.error('Error deleting news:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- EVENTS ---
    const addEvent = async (eventItem) => {
        const payload = { id: Date.now().toString(), title_en: eventItem.titleEn, title_ar: eventItem.titleAr, date: eventItem.date, time: eventItem.time, location_en: eventItem.locationEn, location_ar: eventItem.locationAr, image: eventItem.image };
        const { error } = await supabase.from('events').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateEvent = async (id, updatedEvent) => {
        const payload = { title_en: updatedEvent.titleEn, title_ar: updatedEvent.titleAr, date: updatedEvent.date, time: updatedEvent.time, location_en: updatedEvent.locationEn, location_ar: updatedEvent.locationAr, image: updatedEvent.image };
        const { error } = await supabase.from('events').update(payload).eq('id', id);
        if (!error) fetchGlobalData();
    };
    const deleteEvent = async (id) => {
        const { error } = await supabase.from('events').delete().eq('id', id);
        if (error) {
            console.error('Error deleting event:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- PRESIDENT ---
    const updatePresident = (newPresidentData) => updateSiteSetting('president_info', newPresidentData);

    // --- VICE PRESIDENTS ---
    const updateVicePresidents = (newVicePresidentsData) => updateSiteSetting('vice_presidents', newVicePresidentsData);

    // --- MEDIA ---
    const addMedia = async (mediaItem) => {
        const payload = { id: Date.now().toString(), url: mediaItem.url, type: mediaItem.type || 'image', title_en: mediaItem.titleEn, title_ar: mediaItem.titleAr, date: new Date().toISOString() };
        const { error } = await supabase.from('media').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const deleteMedia = async (id) => {
        const { error } = await supabase.from('media').delete().eq('id', id);
        if (error) {
            console.error('Error deleting media:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- SETTINGS ---
    const updateSettings = (newSettings) => updateSiteSetting('settings', newSettings);

    // --- UNIVERSITIES ---
    const addUniversity = async (uni) => {
        const payload = { 
            id: Date.now().toString(), 
            name_en: uni.nameEn, 
            name_ar: uni.nameAr, 
            location_en: uni.locationEn, 
            location_ar: uni.locationAr, 
            description_en: uni.descriptionEn, 
            description_ar: uni.descriptionAr, 
            type: uni.category, 
            image: uni.image,
            link: uni.link,
            students: uni.students,
            icon: uni.icon,
            accreditation_en: uni.accreditationEn,
            accreditation_ar: uni.accreditationAr,
            overview_en: uni.overviewEn,
            overview_ar: uni.overviewAr
        };
        const { error } = await supabase.from('universities').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateUniversity = async (id, updatedUni) => {
        const payload = { 
            name_en: updatedUni.nameEn, 
            name_ar: updatedUni.nameAr, 
            location_en: updatedUni.locationEn, 
            location_ar: updatedUni.locationAr, 
            description_en: updatedUni.descriptionEn, 
            description_ar: updatedUni.descriptionAr, 
            type: updatedUni.category, 
            image: updatedUni.image,
            link: updatedUni.link,
            students: updatedUni.students,
            icon: updatedUni.icon,
            accreditation_en: updatedUni.accreditationEn,
            accreditation_ar: updatedUni.accreditationAr,
            overview_en: updatedUni.overviewEn,
            overview_ar: updatedUni.overviewAr
        };
        const { error } = await supabase.from('universities').update(payload).eq('id', id);
        if (!error) fetchGlobalData();
    };
    const deleteUniversity = async (id) => {
        const { error } = await supabase.from('universities').delete().eq('id', id);
        if (error) {
            console.error('Error deleting university:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- RANKINGS ---
    const addRanking = async (ranking) => {
        const payload = { 
            id: Date.now().toString(), 
            slug: ranking.slug, 
            title_en: ranking.titleEn || ranking.title, 
            title_ar: ranking.titleAr || ranking.title, 
            score: ranking.score, 
            year: ranking.year, 
            icon: ranking.icon,
            breadcrumb: ranking.breadcrumb,
            subtitle: ranking.subtitle,
            bg_image: ranking.bgImage,
            logo_image: ranking.logoImage,
            about_text: ranking.aboutText,
            achievements: ranking.achievements,
            stats: ranking.stats,
            report_url: ranking.reportUrl,
            methodology_url: ranking.methodologyUrl
        };
        const { error } = await supabase.from('rankings').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateRanking = async (slug, updatedRanking) => {
        const payload = { 
            title_en: updatedRanking.titleEn || updatedRanking.title, 
            title_ar: updatedRanking.titleAr || updatedRanking.title, 
            score: updatedRanking.score, 
            year: updatedRanking.year, 
            icon: updatedRanking.icon,
            breadcrumb: updatedRanking.breadcrumb,
            subtitle: updatedRanking.subtitle,
            bg_image: updatedRanking.bgImage,
            logo_image: updatedRanking.logoImage,
            about_text: updatedRanking.aboutText,
            achievements: updatedRanking.achievements,
            stats: updatedRanking.stats,
            report_url: updatedRanking.reportUrl,
            methodology_url: updatedRanking.methodologyUrl
        };
        const { error } = await supabase.from('rankings').update(payload).eq('slug', slug);
        if (!error) fetchGlobalData();
    };
    const deleteRanking = async (slug) => {
        const { error } = await supabase.from('rankings').delete().eq('slug', slug);
        if (error) {
            console.error('Error deleting ranking:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- ADMINS ---
    const addAdmin = async (admin) => {
        // Calls the RPC we created to handle creating a secure auth user
        const { data, error } = await supabase.rpc('create_admin_user', {
            admin_email: admin.email,
            admin_password: admin.password,
            admin_name: admin.nameEn || admin.name,
            admin_role: admin.role === 'SUPER_ADMIN' ? 'super-admin' : 'admin',
            admin_college_id: admin.collegeId || null
        });
        if (error) {
            console.error('Error creating admin:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };
    const updateAdmin = async (id, updatedAdmin) => {
        const { error } = await supabase.rpc('update_admin_user', {
            admin_id: id,
            admin_email: updatedAdmin.email,
            admin_password: updatedAdmin.password && updatedAdmin.password !== 'password123' ? updatedAdmin.password : null,
            admin_name: updatedAdmin.nameEn || updatedAdmin.name,
            admin_role: updatedAdmin.role === 'SUPER_ADMIN' ? 'super-admin' : 'admin',
            admin_college_id: updatedAdmin.collegeId || null
        });
        if (error) {
            console.error('Error updating admin:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };
    const deleteAdmin = async (id) => {
        // Use the secure RPC function to delete both profile and auth.users entry
        const { error } = await supabase.rpc('delete_admin_user', { admin_id: id });
        if (error) {
            console.error('Error deleting admin:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    // --- CENTERS ---
    const updateCenterCategories = (categories) => updateSiteSetting('center_categories', categories);

    const addCenter = async (center) => {
        const payload = { 
            id: Date.now().toString(), 
            name_en: center.nameEn || center.nameAr, 
            name_ar: center.nameAr, 
            description_en: center.descriptionEn, 
            description_ar: center.descriptionAr, 
            manager_name_en: center.managerNameEn, 
            manager_name_ar: center.managerNameAr, 
            status: center.status || 'active', 
            image: center.image, 
            category: center.category,
            vision_ar: center.visionAr || '',
            vision_en: center.visionEn || '',
            mission_ar: center.missionAr || '',
            mission_en: center.missionEn || '',
            services_ar: center.servicesAr || [],
            services_en: center.servicesEn || [],
            stats: center.stats || { members: 0, courses: 0, rating: 0 },
            contact: center.contact || { phone: '', email: '', location: '' },
            official_url: center.officialUrl || ''
        };
        const { error } = await supabase.from('centers').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateCenter = async (id, updatedCenter) => {
        const payload = { 
            name_en: updatedCenter.nameEn, 
            name_ar: updatedCenter.nameAr, 
            description_en: updatedCenter.descriptionEn, 
            description_ar: updatedCenter.descriptionAr, 
            manager_name_en: updatedCenter.managerNameEn, 
            manager_name_ar: updatedCenter.managerNameAr, 
            status: updatedCenter.status, 
            image: updatedCenter.image, 
            category: updatedCenter.category,
            vision_ar: updatedCenter.visionAr,
            vision_en: updatedCenter.visionEn,
            mission_ar: updatedCenter.missionAr,
            mission_en: updatedCenter.missionEn,
            services_ar: updatedCenter.servicesAr,
            services_en: updatedCenter.servicesEn,
            stats: updatedCenter.stats,
            contact: updatedCenter.contact,
            official_url: updatedCenter.officialUrl
        };
        const { error } = await supabase.from('centers').update(payload).eq('id', id);
        if (!error) fetchGlobalData();
    };
    const deleteCenter = async (id) => {
        const { error } = await supabase.from('centers').delete().eq('id', id);
        if (error) {
            console.error('Error deleting center:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };
    const toggleCenterStatus = async (id) => {
        const center = globalData.centers.find(c => c.id === id);
        if (!center) return;
        const newStatus = center.status === 'active' ? 'inactive' : 'active';
        const { error } = await supabase.from('centers').update({ status: newStatus }).eq('id', id);
        if (!error) fetchGlobalData();
    };

    // --- STUDENT PROJECTS ---
    const addStudentProject = async (project) => {
        const payload = {
            title_en: project.titleEn,
            title_ar: project.titleAr,
            description_en: project.descriptionEn,
            description_ar: project.descriptionAr,
            college_en: project.collegeEn,
            college_ar: project.collegeAr,
            image: project.image
        };
        const { error } = await supabase.from('student_projects').insert([payload]);
        if (!error) fetchGlobalData();
    };
    const updateStudentProject = async (id, updatedProject) => {
        const payload = {
            title_en: updatedProject.titleEn,
            title_ar: updatedProject.titleAr,
            description_en: updatedProject.descriptionEn,
            description_ar: updatedProject.descriptionAr,
            college_en: updatedProject.collegeEn,
            college_ar: updatedProject.collegeAr,
            image: updatedProject.image
        };
        const { error } = await supabase.from('student_projects').update(payload).eq('id', id);
        if (!error) fetchGlobalData();
    };
    const deleteStudentProject = async (id) => {
        const { error } = await supabase.from('student_projects').delete().eq('id', id);
        if (error) {
            console.error('Error deleting student project:', error);
            throw new Error(error.message);
        }
        fetchGlobalData();
    };

    return (
        <GlobalDataContext.Provider value={{
            ...globalData,
            isLoading,
            updateHomeContent,
            addNews, updateNews, deleteNews,
            addEvent, updateEvent, deleteEvent,
            updatePresident, updateVicePresidents,
            addMedia, deleteMedia,
            updateSettings,
            addUniversity, updateUniversity, deleteUniversity,
            addRanking, updateRanking, deleteRanking,
            addAdmin, updateAdmin, deleteAdmin,
            updateCenterCategories, addCenter, updateCenter, deleteCenter, toggleCenterStatus,
            addStudentProject, updateStudentProject, deleteStudentProject,
            refreshData: fetchGlobalData
        }}>
            {children}
        </GlobalDataContext.Provider>
    );
};

export const useGlobalData = () => {
    const context = useContext(GlobalDataContext);
    if (!context) {
        throw new Error('useGlobalData must be used within a GlobalDataProvider');
    }
    return context;
};
