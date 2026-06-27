import React from 'react';
import { useThemeContext } from '../../context/ThemeContext';

const partners = [
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
  { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
  { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
  { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'Cisco', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg' },
];

export default function Partnerships() {
  const { isRtl } = useThemeContext();

  return (
    <section className="bg-white dark:bg-slate-950 py-16 border-t border-slate-100 dark:border-slate-800 overflow-hidden relative transition-colors">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10 text-center">
        <h4 className="text-xl md:text-2xl font-bold text-slate-500 dark:text-slate-400">
          {isRtl ? 'شركاؤنا في النجاح والاعتمادات العالمية' : 'Trusted by Global Industry Leaders & Accreditations'}
        </h4>
      </div>
      
      {/* Gradient Masks for smooth fading edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none transition-colors"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none transition-colors"></div>

      <div className="flex gap-16 group">
        <div className={`flex shrink-0 gap-16 items-center justify-center min-w-full ${isRtl ? 'animate-marqueeRtl' : 'animate-marquee'}`}>
          {partners.map((partner, index) => (
            <img key={`p1-${index}`} src={partner.logo} alt={partner.name} className="h-10 md:h-12 object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          ))}
        </div>
        <div className={`flex shrink-0 gap-16 items-center justify-center min-w-full ${isRtl ? 'animate-marqueeRtl' : 'animate-marquee'}`}>
          {partners.map((partner, index) => (
            <img key={`p2-${index}`} src={partner.logo} alt={partner.name} className="h-10 md:h-12 object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          ))}
        </div>
      </div>
    </section>
  );
}
