import React, { useState } from 'react';
import { ThemeMode, Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TechStackExplorer } from './components/TechStackExplorer';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenConsultation = (pkgId?: string, note?: string) => {
    setPreselectedPackage(pkgId);
    setPreselectedNote(note);
    setQuoteModalOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Navigation Header */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenConsultation={(pkg) => handleOpenConsultation(pkg)}
      />

      {/* Main Page Layout */}
      <main>
        {/* Hero Section */}
        <Hero
          theme={theme}
          onOpenConsultation={() => handleOpenConsultation()}
          onNavigateProjects={() => handleScrollToSection('portfolio')}
        />

        {/* About WILLSTECH */}
        <AboutSection theme={theme} />

        {/* Services Showcase */}
        <ServicesSection
          theme={theme}
          onSelectService={(serviceTitle) => handleOpenConsultation(serviceTitle)}
        />

        {/* Featured Portfolio Projects */}
        <PortfolioSection
          theme={theme}
          onOpenProjectModal={(project) => setSelectedProject(project)}
        />

        {/* Why Choose Us */}
        <WhyChooseUs
          theme={theme}
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* Tech Stack Explorer */}
        <TechStackExplorer theme={theme} />

        {/* Pricing Packages & Cost Estimator */}
        <PricingSection
          theme={theme}
          onSelectPackage={(pkgId, customNote) => handleOpenConsultation(pkgId, customNote)}
        />

        {/* Client Reviews & Testimonials */}
        <TestimonialsSection theme={theme} />

        {/* Frequently Asked Questions */}
        <FAQSection theme={theme} />

        {/* Contact Form & Channels */}
        <ContactSection
          theme={theme}
          preselectedPackage={preselectedPackage}
          preselectedNote={preselectedNote}
        />
      </main>

      {/* Footer */}
      <Footer
        theme={theme}
        onNavigate={handleScrollToSection}
      />

      {/* Project Case Study & Live Simulator Modal */}
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={(titleNote) => handleOpenConsultation(titleNote)}
      />

      {/* Quick Consultation Request Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        theme={theme}
        initialPackage={preselectedPackage}
        initialNote={preselectedNote}
        onClose={() => setQuoteModalOpen(false)}
      />

      {/* WhatsApp Quick Connect Widget */}
      <WhatsAppWidget />
    </div>
  );
}
