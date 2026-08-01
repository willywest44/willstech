import React, { useState } from 'react';
import { ThemeMode } from '../types';
import { motion } from 'motion/react';
import { Calculator, Check, ArrowRight, Sparkles, DollarSign, Layers } from 'lucide-react';

interface CostCalculatorProps {
  theme: ThemeMode;
  onRequestCalculatedQuote: (estimatedPrice: number, breakdown: string) => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  theme,
  onRequestCalculatedQuote
}) => {
  const isDark = theme === 'dark';

  const [projectType, setProjectType] = useState<'starter' | 'business' | 'app'>('business');
  const [pagesCount, setPagesCount] = useState<number>(5);
  const [needDatabase, setNeedDatabase] = useState<boolean>(false);
  const [needAuth, setNeedAuth] = useState<boolean>(false);
  const [needEcommerce, setNeedEcommerce] = useState<boolean>(false);
  const [needMaintenance, setNeedMaintenance] = useState<boolean>(true);

  // Price calculations
  let basePrice = 150;
  if (projectType === 'business') basePrice = 300;
  if (projectType === 'app') basePrice = 500;

  let extraPagesCost = Math.max(0, pagesCount - 3) * 20;
  let dbCost = needDatabase ? 120 : 0;
  let authCost = needAuth ? 80 : 0;
  let ecomCost = needEcommerce ? 150 : 0;
  let maintCost = needMaintenance ? 50 : 0;

  const totalEstimate = basePrice + extraPagesCost + dbCost + authCost + ecomCost + maintCost;

  const handleApply = () => {
    const breakdown = `${projectType.toUpperCase()} package (~${pagesCount} pages) ${needDatabase ? '+ Database ' : ''}${needAuth ? '+ Auth ' : ''}${needEcommerce ? '+ E-commerce ' : ''}${needMaintenance ? '+ Maintenance' : ''}`;
    onRequestCalculatedQuote(totalEstimate, breakdown);
  };

  return (
    <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
      isDark
        ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-cyan-500/40 shadow-xl'
        : 'bg-white border-cyan-500/30 shadow-lg'
    }`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center font-bold">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-heading font-extrabold text-xl text-cyan-400">Interactive Project Cost Estimator</h3>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Customize your features to get an instant tailored estimate.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Controls Column */}
        <div className="space-y-6">
          
          {/* Project Type Select */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
              1. Select Project Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'starter', label: 'Starter ($150+)' },
                { key: 'business', label: 'Business ($300+)' },
                { key: 'app', label: 'Web App ($500+)' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setProjectType(item.key as any)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                    projectType === item.key
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
                      : isDark ? 'bg-slate-950 text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Number of Pages Slider */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                2. Estimated Pages / Screens
              </label>
              <span className="text-xs font-mono font-bold text-cyan-400">{pagesCount} Pages</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={pagesCount}
              onChange={(e) => setPagesCount(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Additional Modules Checkbox Grid */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
              3. Custom Modules & Add-ons
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              
              <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                needDatabase
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                  : isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <input
                  type="checkbox"
                  checked={needDatabase}
                  onChange={(e) => setNeedDatabase(e.target.checked)}
                  className="rounded text-cyan-500"
                />
                <span>Database Integration (+$120)</span>
              </label>

              <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                needAuth
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                  : isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <input
                  type="checkbox"
                  checked={needAuth}
                  onChange={(e) => setNeedAuth(e.target.checked)}
                  className="rounded text-cyan-500"
                />
                <span>User Login System (+$80)</span>
              </label>

              <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                needEcommerce
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                  : isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <input
                  type="checkbox"
                  checked={needEcommerce}
                  onChange={(e) => setNeedEcommerce(e.target.checked)}
                  className="rounded text-cyan-500"
                />
                <span>E-commerce Store (+$150)</span>
              </label>

              <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                needMaintenance
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                  : isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <input
                  type="checkbox"
                  checked={needMaintenance}
                  onChange={(e) => setNeedMaintenance(e.target.checked)}
                  className="rounded text-cyan-500"
                />
                <span>Maintenance Pack (+$50)</span>
              </label>

            </div>
          </div>

        </div>

        {/* Estimation Output Box */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between h-full ${
          isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-400">Estimated Project Total</span>
            <div className="text-4xl sm:text-5xl font-heading font-extrabold text-cyan-400 mt-2 mb-4">
              ${totalEstimate}
            </div>

            <div className="space-y-2 text-xs text-slate-400 border-t border-slate-800/80 pt-4 mb-6">
              <div className="flex justify-between">
                <span>Base Tier ({projectType.toUpperCase()}):</span>
                <span className="font-mono text-slate-200">${basePrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Page Count Adjustment ({pagesCount} pages):</span>
                <span className="font-mono text-slate-200">+${extraPagesCost}</span>
              </div>
              {needDatabase && (
                <div className="flex justify-between text-cyan-400">
                  <span>+ Database System:</span>
                  <span className="font-mono">$120</span>
                </div>
              )}
              {needAuth && (
                <div className="flex justify-between text-cyan-400">
                  <span>+ User Auth & Portal:</span>
                  <span className="font-mono">$80</span>
                </div>
              )}
              {needEcommerce && (
                <div className="flex justify-between text-cyan-400">
                  <span>+ E-commerce Store:</span>
                  <span className="font-mono">$150</span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleApply}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Request Quote With This Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
