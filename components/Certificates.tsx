import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CERTIFICATES_DATA } from '../constants';
import CertificateCard from './CertificateCard';

const Certificates: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === CERTIFICATES_DATA.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? CERTIFICATES_DATA.length - 1 : prev - 1));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section id="certificates" className="py-24 bg-white dark:bg-dark transition-colors overflow-hidden">
      <div className="container mx-auto px-4 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">Certificates</h2>
          <span className="text-slate-500 dark:text-slate-400">My Achievements</span>
        </div>

        <div className="relative max-w-3xl mx-auto h-[450px] md:h-[400px] flex items-center justify-center">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:-left-16 z-20 p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-primary shadow-lg border border-slate-100 dark:border-slate-700 hover:bg-primary hover:text-white transition-all transform hover:scale-110 active:scale-95"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} className="md:w-8 md:h-8" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-2 md:-right-16 z-20 p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-primary shadow-lg border border-slate-100 dark:border-slate-700 hover:bg-primary hover:text-white transition-all transform hover:scale-110 active:scale-95"
            aria-label="Next Slide"
          >
            <ChevronRight size={24} className="md:w-8 md:h-8" />
          </button>

          {/* Slider Content */}
          <div className="w-full relative h-full flex items-center justify-center">
             <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute w-full px-0 md:px-4"
              >
                <CertificateCard data={CERTIFICATES_DATA[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* Dots Pagination */}
        <div className="flex justify-center gap-2 mt-4 md:mt-12">
          {CERTIFICATES_DATA.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'bg-primary w-8' : 'bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;