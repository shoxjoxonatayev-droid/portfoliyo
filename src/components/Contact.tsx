import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, Github, Bot, Phone, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { translations } from '../data';

interface ContactProps {
  lang: 'uz' | 'en';
}

export default function Contact({ lang }: ContactProps) {
  const t = translations[lang];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    // Simulate real database integration / network speed
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Decor blur */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>{t.contactTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            {t.contactSubtitle}
          </motion.h2>
        </div>

        {/* Content Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Communication hubs (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-md space-y-8"
            >
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {lang === 'uz' ? 'Aloqa kanallari' : 'Communication Hub'}
                </h3>
                <p className="text-sm text-gray-400">
                  {t.contactInfoText}
                </p>
              </div>

              {/* Direct links list */}
              <div className="space-y-4">
                {[
                  {
                    icon: Bot,
                    title: 'Telegram',
                    value: '@shoxjaxon_dev',
                    sub: lang === 'uz' ? 'Jonli muhokama' : 'Direct PM Chat',
                    href: 'https://t.me/shoxjaxon_dev',
                    color: 'text-cyan-400 bg-cyan-400/10'
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    value: 'shoxjoxonatayev@gmail.com',
                    sub: lang === 'uz' ? 'Takliflar uchun' : 'Business proposals',
                    href: 'mailto:shoxjoxonatayev@gmail.com',
                    color: 'text-blue-400 bg-blue-400/10'
                  },
                  {
                    icon: Github,
                    title: 'GitHub',
                    value: 'github.com/shoxjaxon',
                    sub: lang === 'uz' ? 'Ochiq manba kodlari' : 'Open-source works',
                    href: 'https://github.com/shoxjaxon',
                    color: 'text-gray-300 bg-white/10'
                  }
                ].map((item, id) => (
                  <a
                    key={id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-slate-950/40 hover:bg-slate-950/80 hover:border-blue-500/10 transition-all duration-200 group"
                  >
                    <div className={`p-3 rounded-xl flex-shrink-0 transition-transform group-hover:scale-110 ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white">{item.title}</h4>
                      <p className="font-mono text-xs text-blue-400 mt-0.5">{item.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.sub}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Extra specs info context */}
              <div className="pt-6 border-t border-white/5 space-y-3 text-xs text-gray-500 font-mono">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <span>{lang === 'uz' ? 'Ish vaqti: 09:00 - 21:00 (UTC+5)' : 'Available: 09:00 - 21:00 (UTC+5)'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-600" />
                  <span>Telegram Call: Open for consulting</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Interactive Submit Form (7 Columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-md"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Visual success notice overlay */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-start gap-3 text-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{t.contactFormSuccess}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-start gap-3 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{t.contactFormError}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono font-medium text-gray-400 uppercase tracking-wider">
                      {t.contactFormName} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950/70 border border-white/5 rounded-xl text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all placeholder-gray-600"
                      placeholder="Shohruz..."
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-mono font-medium text-gray-400 uppercase tracking-wider">
                      {t.contactFormEmail} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950/70 border border-white/5 rounded-xl text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all placeholder-gray-600"
                      placeholder="name@domain.com"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="subject-input" className="text-xs font-mono font-medium text-gray-400 uppercase tracking-wider">
                    {t.contactFormSubject}
                  </label>
                  <input
                    id="subject-input"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-950/70 border border-white/5 rounded-xl text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all placeholder-gray-600"
                    placeholder={lang === 'uz' ? 'Hamkorlik, loyiha buyurtmasi...' : 'Collaboration project, custom bot request...'}
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono font-medium text-gray-400 uppercase tracking-wider">
                    {t.contactFormMsg} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-950/70 border border-white/5 rounded-xl text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all placeholder-gray-600 resize-none"
                    placeholder={lang === 'uz' ? 'Loyiha maʼlumotlarini batafsil yozib qoldiring...' : 'Describe your project specifications or question details...'}
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl text-sm shadow-lg hover:shadow-blue-500/25 transition-all active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-t border-white/10"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? t.contactFormSending : t.contactFormSend}</span>
                </button>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
