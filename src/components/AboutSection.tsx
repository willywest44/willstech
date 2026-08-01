import React from 'react';
import { COMPANY_INFO, CORE_VALUES } from '../data/content';
import { ThemeMode } from '../types';
import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Zap, Award, Target, Eye, Sparkles, Check } from 'lucide-react';

interface AboutSectionProps {
  theme: ThemeMode;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    HeartHandshake: <HeartHandshake className="w-6 h-6 text-cyan-400" />,
    Zap: <Zap className="w-6 h-6 text-cyan-400" />,
    Award: <Award className="w-6 h-6 text-cyan-400" />,
  };

  return (
    <section
      id="about"
      className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-slate-900/60 text-white' : 'bg-slate-100/70 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About WILLSTECH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            {COMPANY_INFO.aboutTitle}
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            {COMPANY_INFO.aboutContent}
          </p>
        </div>

        {/* Mission & Vision Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`p-8 rounded-3xl border relative overflow-hidden group ${
              isDark
                ? 'bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                <Target className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Our Mission</h3>
            </div>
            
            <p className={`text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {COMPANY_INFO.mission}
            </p>

            <ul className="mt-6 space-y-2 text-xs sm:text-sm">
              <li className="flex items-center gap-2 text-cyan-400 font-medium">
                <Check className="w-4 h-4 text-cyan-400" />
                <span>Empowering businesses through scalable software</span>
              </li>
              <li className="flex items-center gap-2 text-cyan-400 font-medium">
                <Check className="w-4 h-4 text-cyan-400" />
                <span>High accessibility and international standard coding</span>
              </li>
            </ul>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`p-8 rounded-3xl border relative overflow-hidden group ${
              isDark
                ? 'bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
                <Eye className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Our Vision</h3>
            </div>

            <p className={`text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {COMPANY_INFO.vision}
            </p>

            <ul className="mt-6 space-y-2 text-xs sm:text-sm">
              <li className="flex items-center gap-2 text-blue-400 font-medium">
                <Check className="w-4 h-4 text-blue-400" />
                <span>Global recognition for technical craftsmanship</span>
              </li>
              <li className="flex items-center gap-2 text-blue-400 font-medium">
                <Check className="w-4 h-4 text-blue-400" />
                <span>Fostering continuous digital transformation</span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Core Values Section */}
        <div className="mt-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold">Core Values That Drive Us</h3>
            <p className={`text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              The principles behind every line of code we write and every solution we launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                  isDark
                    ? 'bg-slate-950/70 border-slate-800 hover:border-cyan-500/40'
                    : 'bg-white border-slate-200 hover:border-cyan-500/40 shadow-sm'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                  {iconMap[val.iconName] || <Zap className="w-6 h-6 text-cyan-400" />}
                </div>
                <h4 className="text-lg font-heading font-bold mb-2">{val.title}</h4>
                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
