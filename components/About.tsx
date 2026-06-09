import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-24">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Introduction
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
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
              Hi, I'm <strong>Rino Ongkowijoyo</strong>, a graduate of the Software Engineering (RPL) program at SMK Negeri 1 Gunungputri, with a strong passion for technology, software development, and continuous learning. Throughout my academic journey, I have developed solid technical skills in programming, web development, and software engineering through various individual and team-based projects.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              In addition to my technical background, I actively participated in organizational activities, serving as President of IT Club and Vice General Secretary of ROHIS, where I strengthened my leadership, communication, teamwork, and organizational skills. These experiences have shaped me into a disciplined, responsible, and adaptable individual capable of working effectively in dynamic environments.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I have gained professional experience in quality control, software development, and technology projects through internships, startup collaborations, and industry-based learning programs. My exposure to both technical and analytical roles has enhanced my problem-solving abilities, attention to detail, and project management skills.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Key experiences include:
              <br />
              • Stock Opname – PT Intitrans Makmur Kencana (May 2026)
              <br />
              • Quality Control – Moonstar Company (December 2024 – May 2025)
              <br />
              • Quality Control – Moonstar Company (November 2025 – January 2026)
              <br />
              • Full Stack Developer – PT Bizpro Indotama (June 2025 – September 2025)
              <br />
              • Frontend Developer – Foodwaste Startup Project (September 2025 – October 2025)
              <br />
              • Vice General Secretary – ROHIS (December 2024 – March 2026)
              <br />
              • President – IT Club (June 2024 – December 2024)
              <br />
              • Finalist – Game Development Competition 2023
              <br />
              • Finalist – Game Development Competition 2025
              <br />
              • Participant – "Problem Solving with A.I" Event by @atamerica (2023)
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I am highly motivated to expand my expertise in software development, web technologies, artificial intelligence, and emerging technologies. I am eager to contribute my skills, collaborate with professionals, and create innovative solutions that deliver meaningful impact in the technology industry while continuously growing both personally and professionally.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;