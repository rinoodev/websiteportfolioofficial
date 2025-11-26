import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, BadgeCheck } from 'lucide-react';
import { SkillCategory } from '../types';

interface SkillCardProps {
  category: SkillCategory;
}

const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-primary">
            <category.icon size={28} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{category.title}</h3>
            <span className="text-sm text-slate-500 dark:text-slate-400">{category.subtitle}</span>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-primary"
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {category.skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-3">
                  {skill.logo ? (
                     <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                       <img src={skill.logo} alt={skill.name} className="w-full h-full object-contain" />
                     </div>
                  ) : (
                    <BadgeCheck size={18} className="text-primary shrink-0" />
                  )}
                  <div>
                    <h4 className="font-medium text-slate-800 dark:text-slate-200 leading-tight">{skill.name}</h4>
                    <span className="text-xs text-slate-400">{skill.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SkillCard;