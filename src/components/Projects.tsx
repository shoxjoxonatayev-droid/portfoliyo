import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Bot, X, Eye, Sparkles, Code } from 'lucide-react';
import { translations, projects } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  lang: 'uz' | 'en';
}

export default function Projects({ lang }: ProjectsProps) {
  const t = translations[lang];
  const [filter, setFilter] = useState<'all' | 'web' | 'bot' | 'uiux'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterItems = [
    { id: 'all', name: t.projectsFilterAll },
    { id: 'web', name: t.projectsFilterWeb },
    { id: 'bot', name: t.projectsFilterBot },
    { id: 'uiux', name: t.projectsFilterUi },
  ];

  const filteredProjects = projects.filter(
    (proj) => filter === 'all' || proj.category === filter
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>{t.projectsTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            {t.projectsSubtitle}
          </motion.h2>
        </div>

        {/* Categories/Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filterItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 transform active:scale-95 ${
                filter === item.id
                  ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'bg-slate-900/60 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Project Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, i) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-slate-900/40 hover:border-blue-500/20 transition-all duration-300"
              >
                {/* Badge Overlay */}
                {proj.featured && (
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase bg-blue-600 text-white shadow-md border border-blue-400/20">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured</span>
                  </div>
                )}

                {/* Card Top: Image Overlay with Hover Actions */}
                <div className="relative aspect-video overflow-hidden bg-slate-950">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  {/* Hover Glassmorphism Shade Mask */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                      aria-label="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-900 border border-white/10 hover:border-white/20 text-white rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75"
                        aria-label="View Code"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-blue-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                      {lang === 'uz' ? proj.descriptionUz : proj.descriptionEn}
                    </p>
                  </div>

                  {/* Badges & Actions */}
                  <div className="space-y-4 pt-3 border-t border-white/5">
                    {/* Tech badging */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((badge) => (
                        <span
                          key={badge}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium text-gray-400 bg-slate-900 border border-white/5"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                      >
                        <span>{lang === 'uz' ? 'Tafsilotlar' : 'Details'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex gap-2.5">
                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                            title={t.projectsCode}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {proj.telegram && (
                          <a
                            href={proj.telegram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors"
                            title={t.projectsBot}
                          >
                            <Bot className="w-4 h-4" />
                          </a>
                        )}
                        {proj.demo && !proj.telegram && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 transition-colors"
                            title={t.projectsDemo}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detail Exhibition Modal (Lightbox Dialog) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              {/* Backscreen blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              />

              {/* Box Dialog Body */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative w-full max-w-3xl rounded-3xl border border-white/10 bg-slate-900 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/60 text-gray-400 hover:text-white border border-white/10 active:scale-90 transition-all"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Cover graphic */}
                <div className="relative aspect-video w-full bg-slate-950 flex-shrink-0">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-blue-600/20 border border-blue-500/30 text-blue-400 uppercase tracking-wide">
                      {selectedProject.category}
                    </span>
                  </div>
                </div>

                {/* Description Space (Scrollable) */}
                <div className="p-6 sm:p-8 overflow-y-auto scrollbar-thin space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {lang === 'uz' ? selectedProject.descriptionUz : selectedProject.descriptionEn}
                    </p>
                  </div>

                  {/* Highlights of professional solving */}
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-mono font-bold">Key Project Outcomes</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300">
                      {[
                        lang === 'uz' ? '🔥 100% responsive va cross-browser mosligi' : '🔥 100% responsive and cross-browser fluidity',
                        lang === 'uz' ? '⚡️ Soniya ichida yuklanadigan yuqori tezlik' : '⚡️ Sub-second content visual rendering speeds',
                        lang === 'uz' ? '🔒 Zamonaviy maʼlumotlar xavfsizligi' : '🔒 Advanced modern cybersecurity guidelines',
                        lang === 'uz' ? '🛠️ Modular tuzilgan toza va toʻliq tiplashtirilgan kod' : '🛠️ Production modular clean TypeScript structures'
                      ].map((item, id) => (
                        <li key={id} className="flex items-center gap-2">
                          <span className="text-blue-500 leading-none">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom details links */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium text-gray-300 bg-slate-950 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-slate-950 border border-white/5 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>{t.projectsCode}</span>
                        </a>
                      )}

                      {selectedProject.telegram && (
                        <a
                          href={selectedProject.telegram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <Bot className="w-3.5 h-3.5" />
                          <span>{t.projectsBot}</span>
                        </a>
                      )}

                      {selectedProject.demo && !selectedProject.telegram && (
                        <a
                          href={selectedProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/10"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{t.projectsDemo}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
