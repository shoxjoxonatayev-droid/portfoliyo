import React from 'react';
import { Bot, Mail, Github, ArrowUp, Code2 } from 'lucide-react';
import { translations } from '../data';

interface FooterProps {
  lang: 'uz' | 'en';
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-white/5 bg-gray-950 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Logo brand */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={handleScrollToTop}>
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/30 text-blue-500">
              <Code2 className="w-4.5 h-4.5" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Atayev<span className="text-blue-500 font-extrabold">.</span>
            </span>
          </div>

          {/* Social connections */}
          <div className="flex items-center gap-4">
            {[
              { icon: Bot, href: 'https://t.me/shoxjaxon_dev', title: 'Telegram' },
              { icon: Github, href: 'https://github.com/shoxjaxon', title: 'GitHub' },
              { icon: Mail, href: 'mailto:shoxjoxonatayev@gmail.com', title: 'Email' }
            ].map((soc, i) => (
              <a
                key={i}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                title={soc.title}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all border border-white/5"
              >
                <soc.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom stats row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-gray-500">
          <div>
            <span>© {new Date().getFullYear()} Shohjahon Atayev. {t.footerCopyright}</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={handleScrollToTop}>
              shohjahon.dev
            </span>
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors font-semibold"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
