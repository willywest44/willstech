import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/content';
import { ThemeMode } from '../types';
import { Sun, Moon, Menu, X, ArrowRight, MessageSquare } from 'lucide-react';
import willstechLogoImg from '../assets/images/willstech_logo_1785617272145.jpg';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenConsultation: (packageId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenConsultation
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'services', 'portfolio', 'why-us', 'pricing', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-cyan-950/20 py-3'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 group"
            id="brand-logo-link"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950 flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-cyan-500/20">
              <img
                src={willstechLogoImg}
                alt="WILLSTECH Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-extrabold text-xl tracking-tight leading-none ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                WILLS<span className="text-cyan-500">TECH</span>
              </span>
              <span className={`text-[10px] font-medium tracking-widest uppercase ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Digital Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/40 p-1.5 rounded-full border border-slate-800/60 backdrop-blur-md" id="desktop-nav-menu">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  id={`nav-item-${sectionId}`}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? 'bg-cyan-500/15 text-cyan-400 font-semibold border border-cyan-500/30'
                        : 'bg-cyan-500/10 text-cyan-700 font-semibold border border-cyan-500/20'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Theme Switcher Button */}
            <button
              onClick={onToggleTheme}
              id="theme-toggle-btn"
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                isDark
                  ? 'bg-slate-900 text-amber-400 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 hover:border-slate-300'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Consultation CTA */}
            <button
              onClick={() => onOpenConsultation()}
              id="header-consultation-btn"
              className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-xl animate-pulse opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className={`relative px-4 py-2 rounded-[11px] font-semibold text-sm flex items-center gap-2 transition-all duration-200 ${
                isDark
                  ? 'bg-slate-950 text-cyan-300 group-hover:bg-slate-900'
                  : 'bg-white text-slate-900 group-hover:bg-slate-50'
              }`}>
                <span>Get Consultation</span>
                <ArrowRight className="w-4 h-4 text-cyan-500 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              id="mobile-theme-toggle"
              aria-label="Toggle theme"
              className={`p-2 rounded-lg border ${
                isDark
                  ? 'bg-slate-900 text-amber-400 border-slate-800'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-trigger"
              aria-label="Toggle navigation menu"
              className={`p-2 rounded-lg border ${
                isDark
                  ? 'bg-slate-900 text-slate-200 border-slate-800'
                  : 'bg-slate-100 text-slate-800 border-slate-200'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b transition-all duration-200 ${
          isDark
            ? 'bg-slate-950/95 border-slate-800 text-slate-100'
            : 'bg-white/95 border-slate-200 text-slate-900'
        }`} id="mobile-nav-panel">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isDark
                    ? 'hover:bg-slate-900 text-slate-200 hover:text-cyan-400'
                    : 'hover:bg-slate-100 text-slate-700 hover:text-cyan-600'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-slate-800/50 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold text-center flex items-center justify-center gap-2"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl border border-emerald-500/40 text-emerald-400 font-medium text-center flex items-center justify-center gap-2 hover:bg-emerald-500/10 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
