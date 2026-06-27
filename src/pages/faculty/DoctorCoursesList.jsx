import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useThemeContext } from '../../context/ThemeContext';

export default function DoctorCoursesList({ doctorId }) {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { isRtl } = useThemeContext();

    useEffect(() => {
        if (!doctorId) return;
        
        const fetchCourses = async () => {
            try {
                // Fetch courses assigned to this doctor
                const { data, error } = await supabase
                    .from('courses')
                    .select(`
                        id,
                        name_en,
                        name_ar,
                        code,
                        credits,
                        course_enrollments (count)
                    `)
                    .eq('doctor_id', doctorId);
                    
                if (error) throw error;
                setCourses(data || []);
            } catch (err) {
                console.error("Error fetching courses", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCourses();
    }, [doctorId]);

    if (isLoading) {
        return <div className="text-center py-8 text-slate-500">Loading courses...</div>;
    }

    if (courses.length === 0) {
        return (
            <div className="text-center py-12">
                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">auto_stories</span>
                <p className="text-slate-500">You have no assigned courses yet.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                        <th className="px-6 py-4 font-bold">Course</th>
                        <th className="px-6 py-4 font-bold">Code</th>
                        <th className="px-6 py-4 font-bold">Credits</th>
                        <th className="px-6 py-4 font-bold">Enrolled Students</th>
                        <th className="px-6 py-4 font-bold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {courses.map(course => (
                        <tr key={course.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                {isRtl ? course.name_ar : course.name_en}
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-500">
                                {course.code}
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-500">
                                {course.credits}
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-500">
                                {course.course_enrollments?.[0]?.count || 0}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">
                                    Manage Grades
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
