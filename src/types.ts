export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  category: 'web-app' | 'website' | 'ecommerce' | 'management';
  categoryLabel: string;
  description: string;
  longDescription: string;
  image: string;
  demoUrl?: string;
  techStack: string[];
  features: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  client: string;
  year: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  benefits: string[];
  deliverables: string[];
  startingPrice: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period?: string;
  popular?: boolean;
  features: string[];
  notIncluded?: string[];
  ctaText: string;
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'pricing' | 'timeline' | 'technical';
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budgetRange: string;
  message: string;
}

export interface TechStackItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'cloud' | 'tools';
  iconName: string;
  description: string;
  level: string;
}
