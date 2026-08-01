import React, { useState } from 'react';
import { TECH_STACK } from '../data/content';
import { ThemeMode } from '../types';
import { motion } from 'motion/react';
import { Cpu, Layers, Database, Cloud, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';

interface TechStackExplorerProps {
  theme: ThemeMode;
}

export const TechStackExplorer: React.FC<TechStackExplorerProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Technologies' },
    { key: 'frontend', label: 'Frontend & UI' },
    { key: 'backend', label: 'Backend APIs' },
    { key: 'database', label: 'Databases' },
    { key: 'cloud', label: 'Cloud & Hosting' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? TECH_STACK
    : TECH_STACK.filter(t => t.category === selectedCategory);

  return (
    <section className={`py-16 relative border-y ${
      isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-100/40 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>Technology Ecosystem</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold">
              Engineered With Modern Frameworks
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                    : isDark
                      ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                isDark
                  ? 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/40'
                  : 'bg-white border-slate-200 hover:border-cyan-500/40 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center font-bold text-cyan-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm">{item.name}</h4>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {item.description}
                  </p>
                </div>
              </div>
              
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                isDark ? 'bg-slate-900 text-cyan-400' : 'bg-slate-100 text-cyan-700'
              }`}>
                {item.level}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
