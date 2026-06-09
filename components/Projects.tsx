import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Code2 } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';

const Projects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === PROJECTS_DATA.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? PROJECTS_DATA.length - 1 : prev - 1));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 260 : -260,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 260 : -260,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const currentProject = PROJECTS_DATA[activeIndex];

  return (
    <section id="projects" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900/50 transition-colors overflow-hidden">
      <div className="container mx-auto px-4 lg:px-24">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            My Projects
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary"></div>
        </div>

        {/* Slider Wrapper */}
        <div className="relative max-w-2xl mx-auto">

          {/* Cards */}
          <div className="relative h-[520px] md:h-[500px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 320, damping: 32 },
                  opacity: { duration: 0.18 },
                  scale: { duration: 0.18 },
                }}
                className="absolute w-full px-10 md:px-0"
              >
                {/* Card */}
                <div className="w-full max-w-2xl mx-auto group">
                  <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-200/60 dark:border-slate-700/60 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

                    {/* Image Section */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[4rem] z-10 pointer-events-none"></div>
                      <div className="absolute top-3 right-3 z-20">
                        <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700">
                          <Code2 size={13} className="text-primary" />
                          <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Project</span>
                        </div>
                      </div>
                      <div className="overflow-hidden aspect-[16/9]">
                        <img
                          src={currentProject.image}
                          alt={currentProject.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    {/* Info Section */}
                    <div className="px-6 py-5 space-y-3">
                      <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {currentProject.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {currentProject.description}
                      </p>
                      <div className="pt-1">
                        <a
                          href={currentProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline transition-colors"
                        >
                          <ExternalLink size={13} />
                          View Repository
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 md:-left-14 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-md border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 md:-right-14 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-md border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots + Counter */}
        <div className="flex flex-col items-center gap-3 mt-16 md:mt-20">
          <div className="flex items-center gap-2">
            {PROJECTS_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > activeIndex ? 1 : -1);
                  setActiveIndex(index);
                }}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-primary w-7 h-2.5'
                    : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 w-2.5 h-2.5'
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
            {activeIndex + 1} / {PROJECTS_DATA.length}
          </span>
        </div>

      </div>
    </section>
  );
};

export default Projects;