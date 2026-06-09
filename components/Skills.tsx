import React from 'react';
import SkillCard from './SkillCard';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="container mx-auto px-4 lg:px-24">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            My Skills
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {SKILLS_DATA.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;