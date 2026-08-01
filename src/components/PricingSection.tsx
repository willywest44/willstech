import React, { useState } from 'react';
import { PRICING_PACKAGES } from '../data/content';
import { ThemeMode, PricingPackage } from '../types';
import { CostCalculator } from './CostCalculator';
import { motion } from 'motion/react';
import { Check, X, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface PricingSectionProps {
  theme: ThemeMode;
  onSelectPackage: (packageId: string, customNote?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  theme,
  onSelectPackage
}) => {
  const isDark = theme === 'dark';
  const [showCalculator, setShowCalculator] = useState<boolean>(false);

  return (
    <section
      id="pricing"
      className={`py-20 md:py-28 relative transition-colors duration-300 ${
        isDark ? 'bg-slate-900/60 text-white' : 'bg-slate-100/60 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Investment Plans</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            Affordable & Clear Pricing Packages
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Simple, upfront rates for websites and web applications with no hidden fees.
          </p>
        </div>

        {/* 3 Pricing Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${
                pkg.popular
                  ? isDark
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-cyan-500 shadow-xl shadow-cyan-950/50 ring-2 ring-cyan-500/40 md:-translate-y-3'
                    : 'bg-white border-cyan-500 shadow-xl ring-2 ring-cyan-500/20 md:-translate-y-3'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md">
                  Most Popular Choice
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-6">
                  <h3 className="font-heading font-extrabold text-2xl mb-2">{pkg.name}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {pkg.tagline}
                  </p>
                </div>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-slate-800/60">
                  <span className={`text-xs uppercase tracking-wider font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Starting from
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-4xl sm:text-5xl font-heading font-extrabold text-cyan-400">
                      {pkg.price}
                    </span>
                    <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      USD
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                    Included Features:
                  </span>
                  {pkg.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <div className="w-5 h-5 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                    </div>
                  ))}

                  {pkg.notIncluded?.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm opacity-40">
                      <div className="w-5 h-5 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5" />
                      </div>
                      <span className="line-through">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Request Quote Button */}
              <button
                onClick={() => onSelectPackage(pkg.id)}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98]'
                    : isDark
                      ? 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                }`}
              >
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </motion.div>
          ))}
        </div>

        {/* Interactive Cost Calculator Toggle */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <button
              onClick={() => setShowCalculator(!showCalculator)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 font-semibold text-sm hover:bg-cyan-500/20 transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>{showCalculator ? "Hide Custom Cost Estimator" : "Open Interactive Custom Cost Estimator"}</span>
            </button>
          </div>

          {showCalculator && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <CostCalculator
                theme={theme}
                onRequestCalculatedQuote={(estimatedPrice, breakdown) => {
                  onSelectPackage('custom-app', `Custom Estimate: $${estimatedPrice} (${breakdown})`);
                }}
              />
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
