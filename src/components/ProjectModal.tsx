import React, { useState } from 'react';
import { Project, ThemeMode } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, CheckCircle2, Layers, Cpu, Laptop, ShieldCheck, ArrowRight, Play } from 'lucide-react';
import willstechLogoImg from '../assets/images/willstech_logo_1785617272145.jpg';

interface ProjectModalProps {
  project: Project | null;
  theme: ThemeMode;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  theme,
  onClose,
  onRequestSimilar
}) => {
  if (!project) return null;
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>('overview');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-5xl rounded-3xl border overflow-hidden z-10 my-auto shadow-2xl max-h-[90vh] flex flex-col ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Header Bar */}
          <div className={`px-6 py-4 flex items-center justify-between border-b ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                {project.categoryLabel}
              </span>
              <h3 className="font-heading font-extrabold text-xl truncate">{project.title}</h3>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    activeTab === 'overview' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('demo')}
                  className={`px-3 py-1 rounded-md transition-all flex items-center gap-1 ${
                    activeTab === 'demo' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Live Simulator</span>
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
            
            {activeTab === 'overview' ? (
              <>
                {/* Hero Image */}
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800 shadow-lg bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-xs text-cyan-400 font-mono">Client Case Study</span>
                      <h4 className="text-2xl font-heading font-extrabold text-white">{project.client}</h4>
                    </div>
                  </div>
                </div>

                {/* Description & Impact Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-4">
                    <h4 className="text-lg font-heading font-bold text-cyan-400">Project Overview & Architecture</h4>
                    <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {project.longDescription}
                    </p>

                    <div className="pt-4">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Solution Features</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feat, idx) => (
                          <div key={idx} className={`p-3 rounded-xl border flex items-start gap-2 text-xs font-medium ${
                            isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}>
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Sidebar Metrics & Tech */}
                  <div className="md:col-span-4 space-y-6">
                    <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Impact Metrics</h5>
                      <div className="space-y-3">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="flex items-center justify-between text-xs">
                            <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{m.label}:</span>
                            <span className="font-heading font-bold text-cyan-400 text-sm">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Technology Stack</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span key={tech} className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                            isDark ? 'bg-slate-800 text-cyan-300 border-slate-700' : 'bg-slate-100 text-cyan-800 border-slate-300'
                          }`}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Live Demo Interactive Simulator Screen */
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border flex items-center justify-between text-xs ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Simulator Frame: https://demo.willstech.dev/{project.id}</span>
                  </div>
                  <span className="text-slate-400">Interactive Preview</span>
                </div>

                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-950 p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-cyan-500/30 bg-slate-950 flex items-center justify-center">
                        <img
                          src={willstechLogoImg}
                          alt="WILLSTECH Logo"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="font-heading font-bold text-white text-lg">{project.title} Demo</span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      STATUS: ONLINE
                    </span>
                  </div>

                  <div className="my-8 text-center space-y-3">
                    <h4 className="text-2xl font-heading font-extrabold text-white">
                      Simulated Environment for {project.client}
                    </h4>
                    <p className="text-xs text-slate-400 max-w-lg mx-auto">
                      This project features real-time database queries, mobile responsive breakpoints, and automated workflows engineered by WILLSTECH.
                    </p>

                    <div className="flex justify-center gap-4 pt-4">
                      {project.features.slice(0, 3).map((f, i) => (
                        <span key={i} className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-cyan-300">
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs text-slate-500 border-t border-slate-800 pt-3">
                    <span>Performance Rating: 99/100 Core Web Vitals</span>
                    <span>Security: SSL 256-bit Encrypted</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer Action */}
          <div className={`px-6 py-4 flex items-center justify-between border-t ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}>
            <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Want a platform like this built for your business?
            </span>
            <button
              onClick={() => {
                onClose();
                onRequestSimilar(`Similar to ${project.title}`);
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs sm:text-sm hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Build Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
