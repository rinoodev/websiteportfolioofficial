import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-white dark:bg-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-24">

        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Last Education
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto group"
        >
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-200/60 dark:border-slate-700/60 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

            <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[4rem] z-10 pointer-events-none"></div>
              <div className="absolute top-3 right-3 z-20">
                <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700">
                  <GraduationCap size={13} className="text-primary" />
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Graduate</span>
                </div>
              </div>
              <div className="flex items-center justify-center p-6 md:p-8 min-h-[200px] md:min-h-[240px]">
                <img
                  src={EDUCATION_DATA.logo}
                  alt={`${EDUCATION_DATA.school} Logo`}
                  className="w-auto h-auto object-contain max-h-[160px] md:max-h-[200px] transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-md"
                />
              </div>
            </div>

            <div className="px-6 py-5 space-y-3">
              <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {EDUCATION_DATA.school}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Major in <span className="text-primary font-medium">{EDUCATION_DATA.major}</span>
              </p>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 text-xs">
                  <Calendar size={13} />
                  <span>{EDUCATION_DATA.year}</span>
                </div>
                <a
                  href={EDUCATION_DATA.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                >
                  <MapPin size={13} />
                  View Location
                </a>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;