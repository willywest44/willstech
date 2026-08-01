import React from 'react';
import { COMPANY_INFO } from '../data/content';
import { ThemeMode } from '../types';
import { Mail, Phone, MessageSquare, Linkedin, Github, ArrowUp } from 'lucide-react';
import willstechLogoImg from '../assets/images/willstech_logo_1785617272145.jpg';

interface FooterProps {
  theme: ThemeMode;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onNavigate }) => {
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950 flex items-center justify-center shadow-md shadow-cyan-500/20">
                <img
                  src={willstechLogoImg}
                  alt="WILLSTECH Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className={`font-heading font-extrabold text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                WILLS<span className="text-cyan-500">TECH</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm leading-relaxed max-w-sm">
              WILLSTECH is a premier technology solutions company helping businesses, organizations, and startups build modern web platforms and digital experiences.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.github}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-emerald-400 hover:bg-emerald-500/10' : 'bg-slate-100 border-slate-200 text-emerald-600 hover:bg-emerald-50'
                }`}
                aria-label="WhatsApp Contact"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-heading font-bold text-sm uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              {['about', 'services', 'portfolio', 'why-us', 'pricing', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item)}
                    className="hover:text-cyan-400 transition-colors capitalize cursor-pointer"
                  >
                    {item.replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={`font-heading font-bold text-sm uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>Website Development</li>
              <li>Web Applications</li>
              <li>E-commerce Solutions</li>
              <li>Website Redesign</li>
              <li>Technology Consulting</li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className={`font-heading font-bold text-sm uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{COMPANY_INFO.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-emerald-400">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="underline hover:text-emerald-300">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-12 mt-12 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} WILLSTECH Digital Technology Agency. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span>Built with Modern Technology & Precision</span>
            <button
              onClick={scrollToTop}
              className={`p-2 rounded-lg border transition-colors ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
              }`}
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
