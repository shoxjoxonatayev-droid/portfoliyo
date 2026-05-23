import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Terminal, Wrench, ListFilter } from 'lucide-react';
import { translations, skills } from '../data';

interface SkillsProps {
  lang: 'uz' | 'en';
}

export default function Skills({ lang }: SkillsProps) {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'tools'>('all');

  const categories = [
    { id: 'all', name: lang === 'uz' ? 'Barchasi' : 'All Tech', icon: ListFilter },
    { id: 'frontend', name: t.skillsCatFrontend, icon: Cpu },
    { id: 'backend', name: t.skillsCatBackend, icon: Terminal },
    { id: 'tools', name: t.skillsCatTools, icon: Wrench },
  ];

  const filteredSkills = skills.filter(
    skill => activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/45">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>{t.skillsTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            {t.skillsSubtitle}
          </motion.h2>
        </div>

        {/* Categories Drawer/Selectors */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'bg-slate-900/60 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Bento/Grid View */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="p-5 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/30 hover:bg-slate-900/60 transition-all duration-300 group hover:border-blue-500/20 shadow-md flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-display font-bold text-gray-200 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Horizontal Progress Bars */}
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 h-full rounded-full"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
                  <span>{skill.category}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 font-extrabold">● Active</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
