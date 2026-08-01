import React, { useState } from 'react';
import { SERVICES } from '../data/content';
import { ThemeMode, Service } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Code, ShoppingBag, RefreshCw, Zap, Check, ArrowRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';

interface ServicesSectionProps {
  theme: ThemeMode;
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ theme, onSelectService }) => {
  const isDark = theme === 'dark';
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-6 h-6 text-cyan-400" />,
    Code: <Code className="w-6 h-6 text-cyan-400" />,
    ShoppingBag: <ShoppingBag className="w-6 h-6 text-cyan-400" />,
    RefreshCw: <RefreshCw className="w-6 h-6 text-cyan-400" />,
    Zap: <Zap className="w-6 h-6 text-cyan-400" />,
  };

  const currentService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  return (
    <section
      id="services"
      className={`py-20 md:py-28 relative transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            Comprehensive Digital & Tech Services
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            We provide end-to-end technology solutions crafted for growth, security, and digital dominance.
          </p>
        </div>

        {/* Interactive Services Selector & Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Service Cards List */}
          <div className="lg:col-span-5 space-y-3">
            {SERVICES.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <motion.div
                  key={service.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? 'bg-gradient-to-r from-slate-900 to-slate-900/90 border-cyan-500/80 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/30'
                        : 'bg-white border-cyan-500 shadow-md ring-1 ring-cyan-500/20'
                      : isDark
                        ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700'
                        : 'bg-white/80 border-slate-200 hover:bg-slate-100/90 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : isDark ? 'bg-slate-800 text-cyan-400' : 'bg-slate-100 text-cyan-600'
                    }`}>
                      {iconMap[service.iconName] || <Globe className="w-6 h-6" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-heading font-bold text-lg truncate">{service.title}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                            : isDark ? 'text-slate-400 bg-slate-800' : 'text-slate-500 bg-slate-100'
                        }`}>
                          From {service.startingPrice}
                        </span>
                      </div>
                      <p className={`text-xs line-clamp-2 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Detailed Service Spotlight Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className={`p-8 rounded-3xl border relative overflow-hidden ${
                  isDark
                    ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-slate-800 shadow-xl'
                    : 'bg-white border-slate-200 shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between pb-6 border-b border-slate-800/60 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center">
                      {iconMap[currentService.iconName]}
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-2xl text-cyan-400">{currentService.title}</h3>
                      <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Starting from <strong className="text-cyan-400">{currentService.startingPrice}</strong>
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onSelectService(currentService.title)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className={`text-base leading-relaxed mb-8 ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {currentService.fullDesc}
                </p>

                {/* Key Benefits Grid */}
                <div className="mb-8">
                  <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Key Benefits & Advantages
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentService.benefits.map((benefit, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm ${
                          isDark ? 'bg-slate-950/60 border-slate-800/80 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div>
                  <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    What We Deliver
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentService.deliverables.map((del, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          isDark
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20'
                            : 'bg-cyan-50 text-cyan-800 border-cyan-200'
                        }`}
                      >
                        ✓ {del}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
