import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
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
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  const currentProject = PROJECTS_DATA[activeIndex];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-24">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">Projects</h2>
          <span className="text-slate-500 dark:text-slate-400">Most recent work</span>
        </div>

        {/* Content Wrapper */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col gap-6 lg:gap-8"
            >
              {/* Image Section */}
              <div className="w-full bg-slate-50 dark:bg-slate-800 p-2 lg:p-4 rounded-2xl shadow-sm">
                 <div className="rounded-xl overflow-hidden shadow-md aspect-[16/9]">
                    <img 
                      src={currentProject.image} 
                      alt={currentProject.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                 </div>
              </div>

              {/* Text & Navigation Section */}
              <div className="flex items-center justify-between gap-2 md:gap-8">
                {/* Left Arrow */}
                <button
                  onClick={prevSlide}
                  className="p-2 md:p-3 rounded-full text-primary hover:bg-primary/10 transition-colors shrink-0 active:scale-95"
                  aria-label="Previous Project"
                >
                  <ChevronLeft size={28} className="md:w-8 md:h-8" />
                </button>

                {/* Text Content */}
                <div className="flex-1 text-center">
                   <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 md:mb-4">
                     {currentProject.title}
                   </h3>
                   <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-sm md:text-base line-clamp-4 md:line-clamp-none">
                     {currentProject.description}
                   </p>
                   
                   <a 
                     href={currentProject.repoUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-medium text-sm md:text-base shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all hover:-translate-y-1"
                   >
                     GitHub Repository <ExternalLink size={16} className="md:w-[18px] md:h-[18px]" />
                   </a>
                </div>

                {/* Right Arrow */}
                <button
                  onClick={nextSlide}
                  className="p-2 md:p-3 rounded-full text-primary hover:bg-primary/10 transition-colors shrink-0 active:scale-95"
                  aria-label="Next Project"
                >
                  <ChevronRight size={28} className="md:w-8 md:h-8" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;