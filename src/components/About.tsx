import React from 'react';
import { motion } from 'motion/react';
import { Award, Code2, Coffee, Users, Briefcase, Calendar } from 'lucide-react';
import { translations, experiences } from '../data';

interface AboutProps {
  lang: 'uz' | 'en';
}

export default function About({ lang }: AboutProps) {
  const t = translations[lang];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>{t.aboutTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            {t.aboutSubtitle}
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Bio & Stats (7 Columns) */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                {lang === 'uz' ? 'Men Shohjahon Atayev, Dasturchiman' : 'I am Shohjahon Atayev, Developer'}
              </h3>
              <p className="text-gray-400 leading-relaxed font-sans text-base">
                {t.aboutBio}
              </p>
            </motion.div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: t.aboutStatExp, val: '3+', icon: Award, color: 'text-blue-500 bg-blue-500/10' },
                { label: t.aboutStatProj, val: '45+', icon: Code2, color: 'text-cyan-400 bg-cyan-400/10' },
                { label: t.aboutStatCoffee, val: '1200+', icon: Coffee, color: 'text-orange-400 bg-orange-400/10' },
                { label: t.aboutStatClients, val: '35+', icon: Users, color: 'text-indigo-400 bg-indigo-400/10' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/60 hover:border-blue-500/20 transition-all duration-300 group flex flex-col gap-3"
                >
                  <div className={`p-2.5 rounded-xl w-fit ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-white font-display tracking-tight">{stat.val}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Timeline Experience (6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-md"
            >
              <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-500" />
                <span>{t.aboutTimelineTitle}</span>
              </h3>

              <div className="relative border-l border-white/10 pl-5 sm:pl-8 space-y-8 py-2">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="relative"
                  >
                    {/* Circle timeline pin */}
                    <div className="absolute -left-[29px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full border border-blue-500 bg-gray-950 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-md w-fit">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white font-display">
                        {lang === 'uz' ? exp.roleUz : exp.roleEn}
                      </h4>
                      <p className="text-xs font-mono text-gray-500">{exp.company}</p>
                      <p className="text-sm text-gray-400 leading-relaxed font-sans mt-2">
                        {lang === 'uz' ? exp.descUz : exp.descEn}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
