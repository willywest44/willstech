import React from 'react';
import { WHY_CHOOSE_US } from '../data/content';
import { ThemeMode } from '../types';
import { motion } from 'motion/react';
import { Cpu, Target, Smartphone, DollarSign, Clock, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

interface WhyChooseUsProps {
  theme: ThemeMode;
  onOpenConsultation: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ theme, onOpenConsultation }) => {
  const isDark = theme === 'dark';

  const iconMap: Record<string, React.ReactNode> = {
    Cpu: <Cpu className="w-7 h-7 text-cyan-400" />,
    Target: <Target className="w-7 h-7 text-cyan-400" />,
    Smartphone: <Smartphone className="w-7 h-7 text-cyan-400" />,
    DollarSign: <DollarSign className="w-7 h-7 text-cyan-400" />,
    Clock: <Clock className="w-7 h-7 text-cyan-400" />,
  };

  return (
    <section
      id="why-us"
      className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The WILLSTECH Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            Why Choose WILLSTECH?
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            We bridge the gap between complex software engineering and strategic business growth.
          </p>
        </div>

        {/* 5 Core Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 rounded-3xl border relative group transition-all duration-300 hover:scale-[1.02] ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900'
                  : 'bg-white border-slate-200 shadow-sm hover:border-cyan-500/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  {iconMap[item.icon] || <Cpu className="w-7 h-7 text-cyan-400" />}
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                  isDark ? 'bg-slate-950 text-cyan-400 border-cyan-500/30' : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                }`}>
                  {item.badge}
                </span>
              </div>

              <h3 className="text-xl font-heading font-extrabold mb-3 group-hover:text-cyan-400 transition-colors">
                {item.title}
              </h3>

              <p className={`text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {item.desc}
              </p>
            </motion.div>
          ))}

          {/* Special CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-700 text-slate-950 flex flex-col justify-between shadow-xl"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-950/70">Ready to Upgrade?</span>
              <h3 className="text-2xl font-heading font-extrabold text-slate-950 mt-2 mb-3">
                Let's Build Something Exceptional Together
              </h3>
              <p className="text-xs sm:text-sm text-slate-950/90 leading-relaxed">
                Transform your business with standard-setting web design and reliable engineering.
              </p>
            </div>

            <button
              onClick={onOpenConsultation}
              className="mt-6 py-3 px-6 rounded-xl bg-slate-950 text-white font-bold text-sm shadow-lg hover:bg-slate-900 transition-all text-center"
            >
              Schedule Consultation
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
