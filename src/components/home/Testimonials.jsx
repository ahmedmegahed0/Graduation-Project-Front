import React from 'react';
import { useThemeContext } from '../../context/ThemeContext';

const testimonials = [
  {
    id: 1,
    nameEn: 'Sarah Ahmed',
    nameAr: 'سارة أحمد',
    majorEn: 'Computer Science, Class of 2024',
    majorAr: 'علوم الحاسب، دفعة 2024',
    quoteEn: 'The hands-on experience and the modern facilities here have completely transformed my academic journey. I feel ready for the tech industry.',
    quoteAr: 'بجد الكلية هنا فرقت معايا جداً، الشغل العملي والمعامل الحديثة خلتني حاسة إني جاهزة ومستعدة انزل سوق العمل وأنا واثقة في نفسي.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=150&h=150&fit=crop'
  },
  {
    id: 2,
    nameEn: 'Omar Hassan',
    nameAr: 'عمر حسن',
    majorEn: 'Pharmacy, Class of 2023',
    majorAr: 'الصيدلة، دفعة 2023',
    quoteEn: 'What I loved most is the dedicated faculty. They genuinely care about our success and push us to research beyond the curriculum.',
    quoteAr: 'أكتر حاجة عجبتني هنا هي الدكاترة. بجد بيهتموا بينا جداً وبيشجعونا دايماً نبحث وندور برة المنهج التقليدي عشان نبقى مميزين.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&fit=crop'
  },
  {
    id: 3,
    nameEn: 'Laila Mahmoud',
    nameAr: 'ليلى محمود',
    majorEn: 'Tourism & Hotels, Class of 2025',
    majorAr: 'السياحة والفنادق، دفعة 2025',
    quoteEn: 'The international exposure and partnerships gave me the opportunity to intern at a global hotel chain even before graduating.',
    quoteAr: 'فرص التدريب والشراكات الدولية هنا ممتازة. أنا قدرت أتدرب في سلسلة فنادق عالمية من قبل حتى ما أتخرج، وده إداني خبرة مش طبيعية.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&fit=crop'
  }
];

export default function Testimonials() {
  const { isRtl } = useThemeContext();

  return (
    <section className="bg-slate-50 dark:bg-slate-900 py-24 px-6 lg:px-8 transition-colors">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight break-words">
            {isRtl ? 'آراء خريجينا وطلابنا' : 'Voices of Our Students'}
          </h3>
          <div className="mx-auto mt-6 h-1 w-24 bg-primary rounded-full"></div>
          <p className="mt-8 text-lg text-slate-600 dark:text-slate-400 font-medium">
            {isRtl ? 'اكتشف كيف ساعدت جامعتنا هؤلاء الطلاب في بناء مستقبلهم وتحقيق طموحاتهم.' : 'Discover how our university has helped these students shape their futures and achieve their ambitions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="relative group rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
              {/* Large quote icon in background */}
              <span className={`material-symbols-outlined absolute text-[120px] text-slate-50 dark:text-slate-900/50 z-0 pointer-events-none select-none transition-colors top-4 ${isRtl ? 'left-4 rotate-180' : 'right-4'}`}>
                format_quote
              </span>
              
              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6 text-gold-500">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed italic mb-8 min-h-[120px]">
                  "{isRtl ? t.quoteAr : t.quoteEn}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <img src={t.image} alt={isRtl ? t.nameAr : t.nameEn} className="w-14 h-14 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white">{isRtl ? t.nameAr : t.nameEn}</h5>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{isRtl ? t.majorAr : t.majorEn}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
