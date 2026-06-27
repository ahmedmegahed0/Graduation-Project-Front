import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useThemeContext } from '../../context/ThemeContext';

export default function EnrollmentsList({ studentId }) {
    const [enrollments, setEnrollments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { isRtl } = useThemeContext();

    useEffect(() => {
        if (!studentId) return;
        
        const fetchEnrollments = async () => {
            try {
                // Fetch enrollments with related course and grades
                const { data, error } = await supabase
                    .from('course_enrollments')
                    .select(`
                        id,
                        status,
                        semester,
                        courses (
                            id,
                            name_en,
                            name_ar,
                            code,
                            credits
                        ),
                        grades (
                            grade,
                            points
                        )
                    `)
                    .eq('student_id', studentId);
                    
                if (error) throw error;
                setEnrollments(data || []);
            } catch (err) {
                console.error("Error fetching enrollments", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchEnrollments();
    }, [studentId]);

    if (isLoading) {
        return <div className="text-center py-8 text-slate-500">Loading courses...</div>;
    }

    if (enrollments.length === 0) {
        return (
            <div className="text-center py-12">
                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">auto_stories</span>
                <p className="text-slate-500">You are not enrolled in any courses yet.</p>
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
                        <th className="px-6 py-4 font-bold">Semester</th>
                        <th className="px-6 py-4 font-bold">Status</th>
                        <th className="px-6 py-4 font-bold">Grade</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {enrollments.map(enroll => {
                        const course = enroll.courses;
                        const grade = enroll.grades?.[0]; // One to one relation ideally

                        return (
                            <tr key={enroll.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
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
                                    {enroll.semester || 'Fall 2024'}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${
                                        enroll.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400' :
                                        enroll.status === 'dropped' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' :
                                        'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                                    }`}>
                                        {enroll.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    {grade ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg">{grade.grade}</span>
                                            <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">{grade.points} pts</span>
                                        </div>
                                    ) : (
                                        <span className="text-slate-400 font-medium">-</span>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
