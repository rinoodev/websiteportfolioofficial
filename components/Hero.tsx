import React from 'react';
import { motion } from 'framer-motion';
import { Send, MousePointer2 } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen pt-28 pb-12 flex items-center justify-center overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text & Socials */}
          <div className="flex flex-col-reverse lg:flex-row gap-8 items-center lg:items-start">
            
            {/* Social Icons (Vertical) */}
            <div className="flex lg:flex-col gap-6 items-center">
              {SOCIAL_LINKS.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  <link.icon size={24} />
                </motion.a>
              ))}
            </div>

            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-1 text-center lg:text-left space-y-6"
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                Hi! 👋 I'm <br />
                <span className="text-primary">Rino Ongkowijoyo</span>
              </h1>
              
              <h3 className="text-xl lg:text-2xl font-medium text-slate-600 dark:text-slate-300 flex items-center justify-center lg:justify-start gap-2">
                <span className="w-10 h-[1px] bg-slate-400 dark:bg-slate-500 hidden lg:block"></span>
                UI/UX Designer | Fullstack Developer
              </h3>

              <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto lg:mx-0 leading-relaxed">
                I design and build high-quality web applications, focusing on intuitive user experiences and clean code architecture.
              </p>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors"
              >
                Contact Me <Send size={18} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Blob shape using Tailwind arbitrary border-radius */}
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-primary/20 dark:bg-primary/10 animate-pulse rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-xl"></div>
              <div className="relative w-full h-full overflow-hidden border-8 border-slate-100 dark:border-slate-800 shadow-2xl rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-primary">
                <img
                  src="img/people.jpeg"
                  alt="Rino Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary cursor-pointer"
        >
          <span className="text-sm font-medium">Scroll down</span>
          <MousePointer2 size={20} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
