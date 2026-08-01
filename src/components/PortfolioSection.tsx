import React, { useState } from 'react';
import { PROJECTS } from '../data/content';
import { ThemeMode, Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Sparkles, Filter, Eye, Layers, ArrowUpRight } from 'lucide-react';

interface PortfolioSectionProps {
  theme: ThemeMode;
  onOpenProjectModal: (project: Project) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  theme,
  onOpenProjectModal
}) => {
  const isDark = theme === 'dark';
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filterTabs = [
    { key: 'all', label: 'All Projects' },
    { key: 'management', label: 'School & Admin' },
    { key: 'website', label: 'Church & Portals' },
    { key: 'ecommerce', label: 'E-commerce' },
    { key: 'web-app', label: 'Real Estate & Apps' }
  ];

  const filteredProjects = selectedFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section
      id="portfolio"
      className={`py-20 md:py-28 relative transition-colors duration-300 ${
        isDark ? 'bg-slate-900/40 text-white' : 'bg-slate-100/60 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            Our Portfolio & Recent Work
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Explore our recent client success stories, custom web applications, and database platforms.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20 scale-105'
                    : isDark
                      ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 shadow-sm'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`rounded-3xl border overflow-hidden group flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-cyan-500/50 ${
                  isDark
                    ? 'bg-slate-900/80 border-slate-800 hover:shadow-cyan-950/40'
                    : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                {/* Image Container with Zoom & Badge */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-950/80 text-cyan-400 border border-cyan-500/30 backdrop-blur-md">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-xs flex items-center justify-center">
                    <button
                      onClick={() => onOpenProjectModal(project)}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl sm:text-2xl font-heading font-extrabold group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {project.year}
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border ${
                            isDark
                              ? 'bg-slate-950/60 text-slate-300 border-slate-800'
                              : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* View Project Button */}
                    <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                      <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Client: <strong className={isDark ? 'text-slate-200' : 'text-slate-800'}>{project.client}</strong>
                      </span>

                      <button
                        onClick={() => onOpenProjectModal(project)}
                        className={`text-xs font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                          isDark
                            ? 'text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/10'
                            : 'text-cyan-600 border-cyan-500/30 hover:bg-cyan-50'
                        }`}
                      >
                        <span>View Project</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
