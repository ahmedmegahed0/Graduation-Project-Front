import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://avqotfytoweltklhihqz.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2cW90Znl0b3dlbHRrbGhpaHF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NjM1NzUsImV4cCI6MjA5NzQzOTU3NX0.CgPDTQtrzZjBscaiEIrNl0E4RSeMjNugwDa8XGbEX_M');

const center = {
    id: Date.now().toString(),
    name_ar: 'الخدمات الإلكترونية',
    name_en: 'E-Services',
    description_ar: 'منظومة رقمية متكاملة لجامعة مدينة السادات لتقديم أفضل وأسرع الخدمات للطلاب وأعضاء هيئة التدريس والعاملين.',
    description_en: 'An integrated digital system for Sadat City University to provide the best and fastest services.',
    manager_name_ar: 'لجنة التحول الرقمي',
    manager_name_en: 'Digital Transformation Committee',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070',
    category: 'الخدمات الرقمية',
    vision_ar: 'تقديم خدمات رقمية متميزة',
    vision_en: 'Providing distinguished digital services',
    mission_ar: 'تسهيل التعاملات الإلكترونية للطلاب وأعضاء هيئة التدريس',
    mission_en: 'Facilitating electronic transactions for students and faculty',
    services_ar: [
        'التحصيل الإلكتروني (payment.usc.edu.eg)',
        'بوابة الطالب – نظام ابن الهيثم (MyU)',
        'مركز الخدمات الإلكترونية والمعرفية (EKSC)',
        'البريد الجامعي (mail.usc.edu.eg)',
        'مواقع المقررات الدراسية (courses.usc.edu.eg)',
        'نتائج الامتحانات (result.usc.edu.eg)',
        'أرقام الجلوس (seats.usc.edu.eg)',
        'المقترحات والشكاوى (support.usc.edu.eg)'
    ],
    services_en: [
        'Electronic Payment (payment.usc.edu.eg)',
        'Student Portal - MyU',
        'Electronic & Cognitive Services Center (EKSC)',
        'University Email',
        'Course Sites',
        'Exam Results',
        'Seat Numbers',
        'Suggestions & Complaints'
    ],
    official_url: 'https://payment.usc.edu.eg/'
};

async function addCenter() {
    const { data, error } = await supabase.from('centers').insert([center]);
    if (error) {
        console.error('Error inserting center:', error);
    } else {
        console.log('Successfully added E-Services as a center.');
    }
}
addCenter();
