import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Code2, Sparkles } from 'lucide-react';

// Sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'uz' | 'en'>('uz');
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [loadProgress, setLoadProgress] = useState(0);

  // Handle Initial Elite Loading Simulation
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setLoading(false), 500); // Small cushion
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 8;
      });
    }, 120);

    return () => clearInterval(progressInterval);
  }, []);

  // Sync scroll positions with active navigation states
  useEffect(() => {
    if (loading) return;

    const sections = ['hero', 'about', 'skills', 'projects', 'services', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for navbar active trigger

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger on mount to capture initial section
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  return (
    <div className="relative selection:bg-blue-600 selection:text-white bg-gray-950 text-gray-100 min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Intro Loader Animation */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-[999] bg-gray-950 flex flex-col items-center justify-center p-4"
          >
            <div className="space-y-8 flex flex-col items-center max-w-xs w-full">
              {/* Spinner wrapper */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
                  className="w-16 h-16 rounded-full border-2 border-blue-500/20 border-t-blue-500"
                />
                <div className="absolute inset-0 flex items-center justify-center text-blue-500">
                  <Code2 className="w-6 h-6 animate-pulse" />
                </div>
              </div>

              {/* Typed Logo */}
              <div className="text-center space-y-2">
                <h2 className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1.5 justify-center">
                  <span>Atayev</span>
                  <span className="text-blue-500">.</span>
                  <Bot className="w-4 h-4 text-cyan-400 animate-bounce" />
                </h2>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-1">
                  <span>System Booting</span>
                  <span className="animate-pulse">...</span>
                </p>
              </div>

              {/* Numeric and visual loader */}
              <div className="w-full space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-500" />
                    <span>Loading resources</span>
                  </span>
                  <span>{Math.min(loadProgress, 100)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-500"
                    style={{ width: `${Math.min(loadProgress, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Main Portfolio Exhibition */
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen relative"
          >
            {/* Sticky Blurred Glass Navigation */}
            <Navbar lang={lang} setLang={setLang} activeSection={activeSection} />

            {/* Core Sections Layout */}
            <main className="flex-grow">
              <Hero lang={lang} />
              <About lang={lang} />
              <Skills lang={lang} />
              <Projects lang={lang} />
              <Services lang={lang} />
              <Contact lang={lang} />
            </main>

            {/* Premium Developer Footer */}
            <Footer lang={lang} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
