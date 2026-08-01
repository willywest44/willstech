import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/content';
import { ThemeMode, ContactFormData } from '../types';
import { motion } from 'motion/react';
import { Send, Mail, Phone, MessageSquare, Linkedin, Github, CheckCircle2, Sparkles, MapPin, Clock } from 'lucide-react';

interface ContactSectionProps {
  theme: ThemeMode;
  preselectedPackage?: string;
  preselectedNote?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  theme,
  preselectedPackage,
  preselectedNote
}) => {
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Website Development',
    budgetRange: '$300 - $500',
    message: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData(prev => ({
        ...prev,
        projectType: preselectedPackage,
        message: preselectedNote ? `[Requested Package: ${preselectedPackage}]\n${preselectedNote}` : prev.message
      }));
    }
  }, [preselectedPackage, preselectedNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Construct mailto link directly to olamidewilliams2001@gmail.com
    const subject = encodeURIComponent(`[WILLSTECH Inquiry] ${formData.projectType} from ${formData.name}`);
    const mailBody = encodeURIComponent(
      `Hello Olamide,\n\nI would like to inquire about a project:\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Project Type: ${formData.projectType}\n` +
      `Budget Range: ${formData.budgetRange}\n\n` +
      `Message:\n${formData.message}\n`
    );
    
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.location.href = `mailto:olamidewilliams2001@gmail.com?subject=${subject}&body=${mailBody}`;
    }, 800);
  };

  return (
    <section
      id="contact"
      className={`py-20 md:py-28 relative transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight">
            Start Your Digital Project Today
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Have a project in mind or need technology consulting? Fill out the form below or connect directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Contact Details & Quick Channels */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className={`p-8 rounded-3xl border space-y-6 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h3 className="text-2xl font-heading font-extrabold text-cyan-400">
                Contact Information
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                We respond to all project inquiries within 2 to 4 hours. Reach out to discuss your technical requirements.
              </p>

              <div className="space-y-4 pt-2">
                
                {/* Email Primary */}
                <a
                  href={`mailto:${COMPANY_INFO.contactEmail}`}
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-cyan-500/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Direct Inquiry Email</span>
                    <span className="font-semibold text-xs sm:text-sm group-hover:text-cyan-400 transition-colors break-all">
                      {COMPANY_INFO.contactEmail}
                    </span>
                  </div>
                </a>

                {/* Support Email */}
                <a
                  href={`mailto:${COMPANY_INFO.supportEmail}`}
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-cyan-500/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Support Email</span>
                    <span className="font-semibold text-xs sm:text-sm group-hover:text-cyan-400 transition-colors break-all">
                      {COMPANY_INFO.supportEmail}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-cyan-500/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Phone Support</span>
                    <span className="font-semibold text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
                      {COMPANY_INFO.phone}
                    </span>
                  </div>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">Instant WhatsApp</span>
                    <span className="font-semibold text-sm sm:text-base text-emerald-300">
                      Chat Directly With Developer
                    </span>
                  </div>
                </a>

              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-slate-800/60">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                  Connect On Developer Networks
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={COMPANY_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border transition-all flex items-center gap-2 text-xs font-semibold ${
                      isDark
                        ? 'bg-slate-950 text-slate-300 border-slate-800 hover:text-cyan-400 hover:border-cyan-500'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:text-cyan-600'
                    }`}
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={COMPANY_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border transition-all flex items-center gap-2 text-xs font-semibold ${
                      isDark
                        ? 'bg-slate-950 text-slate-300 border-slate-800 hover:text-cyan-400 hover:border-cyan-500'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:text-cyan-600'
                    }`}
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border ${
              isDark
                ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-slate-800 shadow-xl'
                : 'bg-white border-slate-200 shadow-lg'
            }`}>
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-500">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className={`text-sm max-w-md mx-auto leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    Thank you for reaching out to WILLSTECH. A senior technology strategist will review your requirements and respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:scale-105 transition-transform"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-heading font-extrabold">Send Us a Message</h3>
                    <span className="text-xs text-cyan-400 font-mono">* All fields requested</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                        }`}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                        }`}
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Project Type
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                        }`}
                      >
                        <option value="Website Development">Website Development (Starter/Business)</option>
                        <option value="Web Application Development">Web Application Development</option>
                        <option value="E-commerce Solutions">E-commerce Online Store</option>
                        <option value="Website Redesign">Website Redesign & Speed</option>
                        <option value="Technology Consulting">Technology Consulting</option>
                        <option value="Starter Package">Starter Package ($150)</option>
                        <option value="Business Package">Business Package ($300)</option>
                        <option value="Custom Web Application">Custom Web Application ($500+)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Project Details & Requirements
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your business goals, preferred features, or target launch timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-slate-950 font-bold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Submit Project Request</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
