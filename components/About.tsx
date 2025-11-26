import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">About Me</h2>
          <span className="text-slate-500 dark:text-slate-400">My introduction</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-64 h-80 lg:w-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="img/people2.jpeg" 
                alt="About Rino" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-left space-y-6"
          >
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Hi, I'm <strong>Rino Ongkowijoyo</strong>, a graduate of SMKN 1 Gunungputri majoring in Software Engineering (RPL). 
              I have experience in web development and was a two-time finalist in the National Game Creation Competition (LCGN).
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I have also worked at a small startup related to the TEFA project and completed an internship (PKL) as a 
              Full Stack Developer, where I contributed to building real-world applications.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              With a strong passion for continuous learning and exploring the world of technology, 
              I continue to sharpen my skills in the digital industry to face future challenges. 
            </p>

            <div className="pt-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/CV.rinoongkowijoyo.pdf"
                download
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                Download CV <FileText size={18} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
