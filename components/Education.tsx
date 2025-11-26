import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="container mx-auto px-4 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">Last Education</h2>
          <span className="text-slate-500 dark:text-slate-400">My personal journey</span>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row items-center p-6 gap-6 md:gap-8"
        >
          {/* Logo Section */}
          <div className="shrink-0">
             <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center p-2 bg-slate-50 dark:bg-slate-700 rounded-full md:rounded-xl">
               <img 
                 src={EDUCATION_DATA.logo} 
                 alt={`${EDUCATION_DATA.school} Logo`} 
                 className="w-full h-full object-contain"
               />
             </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              {EDUCATION_DATA.school}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 font-medium">
              {EDUCATION_DATA.major}
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <Calendar size={16} />
              <span>{EDUCATION_DATA.year}</span>
            </div>
          </div>

          {/* Map Section */}
          <div className="w-full md:w-1/3 shrink-0 relative group rounded-xl overflow-hidden shadow-md">
            <img 
              src={EDUCATION_DATA.mapImage} 
              alt="School Location Map" 
              className="w-full h-40 object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors pointer-events-none" />
            
            <a 
              href={EDUCATION_DATA.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3 right-3 bg-white dark:bg-slate-900 text-xs font-medium px-3 py-1.5 rounded-md shadow-sm flex items-center gap-1 opacity-90 hover:opacity-100 hover:text-primary transition-all"
            >
              <MapPin size={12} /> View Map
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;