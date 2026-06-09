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

  return (
    <section
      id="certificates"
      className="py-20 md:py-28 bg-slate-50 dark:bg-dark transition-colors overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-24">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            My Certificates
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary" />
        </div>

        {/* Slider Wrapper */}
        <div className="relative max-w-2xl mx-auto">

          {/* Cards */}
          <div className="relative h-[380px] md:h-[370px] flex items-center justify-center">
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
                <CertificateCard data={CERTIFICATES_DATA[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Buttons — outside the card, centered vertically */}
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
        <div className="flex flex-col items-center gap-3 mt-8">
          <div className="flex items-center gap-2">
            {CERTIFICATES_DATA.map((_, index) => (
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
            {activeIndex + 1} / {CERTIFICATES_DATA.length}
          </span>
        </div>

      </div>
    </section>
  );
};

export default Certificates;