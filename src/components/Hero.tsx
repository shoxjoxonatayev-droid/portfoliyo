import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code, MessageSquare, Terminal, RefreshCw, Cpu, Layers } from 'lucide-react';
import { translations } from '../data';

interface HeroProps {
  lang: 'uz' | 'en';
}

export default function Hero({ lang }: HeroProps) {
  const t = translations[lang];
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const rolesUz = ['Frontend Dasturchi', 'Telegram Bot Dasturchi', 'UI/UX Dizayner'];
  const rolesEn = ['Frontend Developer', 'Telegram Bot Developer', 'UI/UX Visualizer'];
  
  const roles = lang === 'uz' ? rolesUz : rolesEn;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullRole = roles[roleIndex];
    
    const tick = () => {
      if (!isDeleting) {
        setTypedText(prev => currentFullRole.substring(0, prev.length + 1));
        if (typedText === currentFullRole) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setTypedText(prev => currentFullRole.substring(0, prev.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setRoleIndex(prev => (prev + 1) % roles.length);
          return;
        }
      }
      
      const speed = isDeleting ? 40 : 100;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, isDeleting ? 40 : 100);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, lang]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 px-4 overflow-hidden grid-bg">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        {/* Visual Intro Info (6 Columns) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wide uppercase font-display"
          >
            <Cpu className="w-3.5 h-3.5 animate-spin-reverse" />
            <span>{t.heroGreeting}</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight"
            >
              Shohjahon <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500">Atayev</span>
            </motion.h1>

            {/* Simulated Typist Terminal Prompt */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 text-lg sm:text-2xl font-mono text-gray-300"
            >
              <span className="text-blue-500 font-extrabold">&gt;&gt;</span>
              <span className="min-h-[36px] flex items-center border-r-2 border-blue-500 animate-pulse pr-1 font-bold text-white tracking-wide">
                {typedText}
              </span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl font-normal"
          >
            {t.heroSub}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all duration-200 group flex items-center gap-2 border-t border-white/10"
            >
              <span>{t.heroCtaTalk}</span>
              <MessageSquare className="w-4 h-4 translate-y-0.5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('projects')}
              className="px-8 py-4 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-gray-200 hover:text-white font-semibold rounded-2xl active:scale-95 transition-all duration-200 flex items-center gap-2"
            >
              <span>{t.heroCtaWork}</span>
              <ArrowUpRight className="w-4 h-4 text-blue-400" />
            </button>
          </motion.div>
        </div>

        {/* Visual Terminal/Dashboard Representation (5 Columns) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 relative w-full"
        >
          {/* Decorative Glowing Rings */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-500 blur-md opacity-30 animate-pulse pointer-events-none" />

          {/* Core Glass Terminal Design */}
          <div className="relative border border-white/10 rounded-2xl bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-2xl">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950/55 border-b border-white/5">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <Terminal className="w-3.5 h-3.5" />
                <span>shohjahon@dev-core</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Window Content */}
            <div className="p-6 font-mono text-sm space-y-4 text-gray-300">
              <p className="text-gray-500"># Fetching global system credentials...</p>
              
              <div className="space-y-1">
                <p><span className="text-emerald-400">const</span> <span className="text-cyan-400">developer</span> = &#123;</p>
                <p className="pl-4">name: <span className="text-orange-300">"Shohjahon Atayev"</span>,</p>
                <p className="pl-4">focus: <span className="text-orange-300">["Mini-Apps", "Interactive-Frontend"]</span>,</p>
                <p className="pl-4">engine: <span className="text-orange-300">"Vite + React + Next.js"</span>,</p>
                <p className="pl-4">botFramework: <span className="text-orange-300">"Aiogram + Node.js"</span>,</p>
                <p className="pl-4">availableForHire: <span className="text-violet-400">true</span></p>
                <p>&#125;;</p>
              </div>

              <div className="space-y-1">
                <p className="text-blue-400">developer.runMicroApps()</p>
                <p className="text-gray-500">&gt;&gt; [Status] Deploying 8 WebApps live...</p>
                <div className="flex gap-2 items-center text-xs text-green-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg self-start">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                  <span>Port 3000 online & secured.</span>
                </div>
              </div>

              {/* Graphical Stack visualizer inside mockup */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                <p className="text-xs text-gray-500"># System Resource Load</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Performance</span>
                    <span>99.2%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full w-[99.2%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating interactive card accents */}
          <div className="absolute -bottom-6 -left-6 bg-slate-950/90 border border-white/5 p-4 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md hidden sm:flex">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-mono">Clean Code</p>
              <p className="text-sm font-bold text-white font-display">Production-Ready</p>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 bg-slate-950/90 border border-white/5 p-4 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md hidden sm:flex">
            <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
              <Layers className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-mono">Components</p>
              <p className="text-sm font-bold text-white font-display">TypeScript Strictly Typed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
