import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Code2, Palette, CheckCircle2, ArrowRight, Sparkles, MessageSquare, X, Send } from 'lucide-react';
import { translations, services } from '../data';

interface ServicesProps {
  lang: 'uz' | 'en';
}

const iconMap: { [key: string]: any } = {
  Bot: Bot,
  Code2: Code2,
  Palette: Palette
};

export default function Services({ lang }: ServicesProps) {
  const t = translations[lang];
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [estimateNotes, setEstimateNotes] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleOrderClick = (serviceId: string) => {
    // Scroll smoothly to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      // Find subject input inside Contact component and populate it, or just scroll
      const subjectInput = document.getElementById('subject-input') as HTMLInputElement;
      if (subjectInput) {
        const item = services.find(s => s.id === serviceId);
        if (item) {
          subjectInput.value = (lang === 'uz' ? `Buyurtma: ${item.titleUz}` : `Order: ${item.titleEn}`);
          // trigger change event in react if necessary
          const event = new Event('input', { bubbles: true });
          subjectInput.dispatchEvent(event);
        }
      }
      
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950/45">
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>{t.servicesTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            {t.servicesSubtitle}
          </motion.h2>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => {
            const IconComp = iconMap[svc.icon] || Code2;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-slate-900/40 p-6 sm:p-8 hover:border-blue-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-xl"
              >
                {/* Glowing subtle hover accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-6">
                  {/* Service Launcher Icon */}
                  <div className="p-4 rounded-2xl w-fit bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-blue-400 transition-colors">
                      {lang === 'uz' ? svc.titleUz : svc.titleEn}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed min-h-[72px]">
                      {lang === 'uz' ? svc.descriptionUz : svc.descriptionEn}
                    </p>
                  </div>

                  {/* Feature Checklists */}
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    {(lang === 'uz' ? svc.featuresUz : svc.featuresEn).map((feat: string, j: number) => (
                      <div key={j} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call To Action Buyurtma */}
                <div className="pt-8">
                  <button
                    onClick={() => handleOrderClick(svc.id)}
                    className="w-full py-4 px-4 bg-slate-950 border border-white/5 hover:border-blue-500/20 text-gray-300 hover:text-white rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white shadow-md active:scale-95"
                  >
                    <span>{t.servicesOrder}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
