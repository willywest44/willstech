import React from 'react';
import { COMPANY_INFO, STATS } from '../data/content';
import { ThemeMode } from '../types';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Code, Cpu, Award, ExternalLink, Play } from 'lucide-react';

import heroBannerImg from '../assets/images/tech_hero_banner_1785615832929.jpg';

interface HeroProps {
  theme: ThemeMode;
  onOpenConsultation: () => void;
  onNavigateProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  theme,
  onOpenConsultation,
  onNavigateProjects
}) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="hero"
      className={`relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Graphic & Tech Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Glowing Radial Background */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] ${
          isDark ? 'bg-radial-glow opacity-80' : 'bg-radial-glow-light opacity-60'
        }`} />

        {/* Tech Background Overlay */}
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <img
            src={heroBannerImg}
            alt="WILLSTECH Tech Matrix"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Grid lines pattern */}
        <div className={`absolute inset-0 ${
          isDark ? 'bg-grid-pattern opacity-40' : 'bg-grid-pattern-light opacity-50'
        }`} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Agency Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md"
              id="hero-top-badge"
            >
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400 tracking-wide uppercase">
                Premier Digital Technology Agency
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-[1.1]"
              id="hero-main-title"
            >
              Build Your Digital Future With{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
                Modern Technology
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg sm:text-xl font-normal leading-relaxed max-w-2xl ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
              id="hero-subheadline"
            >
              {COMPANY_INFO.heroSubtitle}
            </motion.p>

            {/* Call to Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              id="hero-cta-group"
            >
              {/* Consultation Button */}
              <button
                onClick={onOpenConsultation}
                id="hero-btn-consultation"
                className="px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-slate-950 font-bold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* View Projects Button */}
              <button
                onClick={onNavigateProjects}
                id="hero-btn-projects"
                className={`px-7 py-4 rounded-xl font-semibold text-base border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/80 text-white border-slate-700 hover:bg-slate-800 hover:border-slate-600'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100 hover:border-slate-400 shadow-sm'
                }`}
              >
                <span>View Our Projects</span>
                <ExternalLink className="w-4 h-4 text-cyan-400" />
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium opacity-90"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>100% Custom Code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>24/7 Dedicated Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Guaranteed Performance</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Animated Tech Mockup & Floating Stats Visual */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-2xl p-2 bg-gradient-to-b from-cyan-500/20 via-blue-500/10 to-transparent border border-slate-700/60 shadow-2xl backdrop-blur-xl"
            >
              {/* Code/App Visual Card Container */}
              <div className={`rounded-xl overflow-hidden border ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                {/* Window Bar Header */}
                <div className={`px-4 py-3 flex items-center justify-between border-b ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className={`text-xs font-mono font-medium px-3 py-1 rounded-md ${
                    isDark ? 'bg-slate-900 text-slate-400' : 'bg-slate-200 text-slate-600'
                  }`}>
                    willstech.dev/app
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">LIVE</span>
                  </div>
                </div>

                {/* Main Hero Visual Graphic */}
                <div className="relative aspect-[4/3] overflow-hidden group">
                  <img
                    src={heroBannerImg}
                    alt="WILLSTECH Technology Visual"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Cyber Overlay Details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500 text-slate-950">
                        Enterprise Stack
                      </span>
                      <span className="text-xs text-slate-300 font-mono">React 19 • Next.js • Cloud</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white">
                      Scalable Architecture Engineered for Growth
                    </h3>
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -top-6 -left-6 p-4 rounded-xl border shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3 ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-700/80 text-white shadow-cyan-950/50'
                    : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-heading font-extrabold text-cyan-400 leading-tight">4+ Years</div>
                  <div className="text-xs font-medium opacity-80">Development Experience</div>
                </div>
              </motion.div>

              {/* Floating Stat Badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -bottom-6 -right-6 p-4 rounded-xl border shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3 ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-700/80 text-white shadow-blue-950/50'
                    : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-heading font-extrabold text-emerald-400 leading-tight">20+ Projects</div>
                  <div className="text-xs font-medium opacity-80">Successfully Delivered</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Bottom Statistics Row */}
        <div className="mt-16 pt-8 border-t border-slate-800/60" id="hero-stats-row">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                className={`p-6 rounded-2xl border transition-all hover:border-cyan-500/50 ${
                  isDark
                    ? 'bg-slate-900/50 border-slate-800/80 backdrop-blur-sm'
                    : 'bg-white border-slate-200/90 shadow-sm'
                }`}
              >
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-cyan-400 mb-1">
                  {stat.value}
                </div>
                <div className={`font-semibold text-base mb-1 ${
                  isDark ? 'text-slate-100' : 'text-slate-900'
                }`}>
                  {stat.label}
                </div>
                <div className={`text-xs ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {stat.subtitle}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
