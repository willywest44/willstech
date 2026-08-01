import { Project, Service, PricingPackage, CoreValue, Testimonial, FAQItem, TechStackItem } from '../types';

import heroBannerImg from '../assets/images/tech_hero_banner_1785615832929.jpg';
import schoolImg from '../assets/images/school_management_preview_1785615845799.jpg';
import churchImg from '../assets/images/church_website_preview_1785615856895.jpg';
import ecommerceImg from '../assets/images/ecommerce_platform_preview_1785615869904.jpg';
import realEstateImg from '../assets/images/realestate_website_preview_1785615882073.jpg';

export const COMPANY_INFO = {
  name: "WILLSTECH",
  tagline: "Build Your Digital Future With Modern Technology",
  heroSubtitle: "We create professional websites, web applications, and digital solutions that help businesses grow, connect with customers, and succeed online.",
  aboutTitle: "Your Trusted Technology Partner",
  aboutContent: "WILLSTECH helps businesses transform their ideas into powerful digital experiences through innovative technology solutions, creative design, and reliable development services.",
  mission: "To empower organizations worldwide with high-performance digital tools, tailored web applications, and accessible technology solutions that accelerate growth.",
  vision: "To be a leading global digital agency recognized for technical excellence, creative design, and transformative technology solutions for businesses of all scales.",
  contactEmail: "olamidewilliams2001@gmail.com",
  supportEmail: "williamsphilip2002@gmail.com",
  phone: "+2347067040243",
  whatsappNumber: "+2349054551050",
  whatsappUrl: "https://wa.me/2349054551050?text=Hello%20WILLSTECH,%20I'd%20like%20to%20inquire%20about%20a%20project.",
  location: "Global Digital Operations & Tech Hub",
  github: "https://github.com/willywest44",
  linkedin: "https://linkedin.com/in/olamide-williams-450576267/",
  twitter: "https://twitter.com/willstech_dev",
};

export const STATS = [
  { label: "Development Experience", value: "4+ Years", subtitle: "Building modern web platforms" },
  { label: "Projects Completed", value: "20+", subtitle: "Across diverse global industries" },
  { label: "Client Satisfaction", value: "99%", subtitle: "Based on post-launch reviews" },
  { label: "Technology Stack", value: "Modern Tech", subtitle: "React, Next.js, Node & Cloud" },
];

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    shortDesc: "Professional, responsive websites designed to showcase businesses and convert visitors into customers.",
    fullDesc: "We craft fast, search engine optimized, and high-converting websites using modern frontend frameworks. From corporate portals to landing pages, we build experiences that resonate with your target audience.",
    iconName: "Globe",
    benefits: [
      "Custom UI/UX layout tailored to your brand",
      "Mobile-first responsive design across all devices",
      "Built-in SEO structure for organic Google search visibility",
      "Ultra-fast loading speeds under 1.2s page load"
    ],
    deliverables: [
      "Custom Frontend Design",
      "Interactive Contact & Booking Forms",
      "Content Management System (CMS)",
      "Google Analytics & Meta Pixel Integration"
    ],
    startingPrice: "$150"
  },
  {
    id: "web-app",
    title: "Web Application Development",
    shortDesc: "Custom applications and digital platforms built around business needs.",
    fullDesc: "We design and engineer scalable web applications tailored to streamline complex business workflows. From SaaS dashboards to customer portals, we bring powerful backend architectures to life.",
    iconName: "Code",
    benefits: [
      "Tailored business logic and automated data workflows",
      "Secure user authentication and role-based access control",
      "Real-time data synchronization and APIs",
      "High performance with modern database scaling"
    ],
    deliverables: [
      "React/Next.js Single Page App",
      "RESTful API & Database Architecture",
      "User Authentication & Roles",
      "Comprehensive Admin Control Panel"
    ],
    startingPrice: "$500"
  },
  {
    id: "ecommerce",
    title: "E-commerce Solutions",
    shortDesc: "Online stores that help businesses sell products and manage customers efficiently.",
    fullDesc: "Launch your storefront with seamless shopping experiences. We build secure online stores with fast checkout, inventory management, multi-currency support, and payment gateway integrations.",
    iconName: "ShoppingBag",
    benefits: [
      "Intuitive product catalog & instant search filter",
      "Secure multi-gateway payment integrations (Stripe, Paystack, PayPal)",
      "Automated invoice & order management backend",
      "Optimized mobile checkout funnel to reduce cart abandonment"
    ],
    deliverables: [
      "Full Shopping Cart System",
      "Payment Gateway Integration",
      "Inventory Management System",
      "Customer Order Dashboard"
    ],
    startingPrice: "$300"
  },
  {
    id: "redesign",
    title: "Website Redesign",
    shortDesc: "Transform outdated websites into modern, fast, and user-friendly experiences.",
    fullDesc: "Upgrade your existing online presence with a sleek visual makeover, modern typography, mobile responsiveness, and clean code optimization to boost conversions.",
    iconName: "RefreshCw",
    benefits: [
      "Modernized UI/UX matching current SaaS design standards",
      "Massive page speed acceleration and core web vitals boost",
      "Enhanced mobile usability and accessibility compliance",
      "Improved call-to-action placement for higher conversion"
    ],
    deliverables: [
      "Complete Visual Overhaul",
      "Mobile Responsiveness Refactoring",
      "Code Cleanup & Asset Compression",
      "SEO Migration Guarantee"
    ],
    startingPrice: "$200"
  },
  {
    id: "consulting",
    title: "Technology Consulting",
    shortDesc: "Helping businesses choose the right digital solutions.",
    fullDesc: "Gain strategic clarity on your technology stack, cloud infrastructure, app architecture, and digital roadmaps. We evaluate your current systems and recommend optimal growth paths.",
    iconName: "Zap",
    benefits: [
      "Unbiased technical stack recommendations",
      "Cost reduction strategies for cloud and server hosting",
      "Scalability & security auditing",
      "Step-by-step product implementation roadmaps"
    ],
    deliverables: [
      "Architecture Blueprint Report",
      "Tech Stack & Tools Matrix",
      "Security & Performance Audit",
      "1-on-1 Strategy Session"
    ],
    startingPrice: "$100"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "school-management",
    title: "School Management Website",
    category: "management",
    categoryLabel: "Management Platform",
    description: "A database-driven school platform designed to improve digital communication and management.",
    longDescription: "A comprehensive digital ecosystem built for educational institutions. Featuring real-time gradebooks, automated attendance tracking, online fee payments, parent-teacher portals, and event announcements in one unified database system.",
    image: schoolImg,
    techStack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Database-driven Student & Teacher Directory",
      "Parent Portal for Attendance & Grade Tracking",
      "Automated Fee Billing & Digital Receipts",
      "Real-time School Noticeboard & Events Calendar"
    ],
    metrics: [
      { label: "Students Managed", value: "2,500+" },
      { label: "Admin Time Saved", value: "65%" },
      { label: "Parent Engagement", value: "+80%" }
    ],
    client: "St. Mark Academy",
    year: "2024"
  },
  {
    id: "church-website",
    title: "Church Website",
    category: "website",
    categoryLabel: "Community Portal",
    description: "A platform for sermons, events, announcements, and community engagement.",
    longDescription: "An inspiring community portal designed for modern ministries. Includes audio/video sermon archives, integrated live stream player, online donation processing, event calendar, and automated weekly announcements.",
    image: churchImg,
    techStack: ["React", "Vite", "Tailwind CSS", "Firebase", "Stripe API"],
    features: [
      "HD Video & Audio Sermon Library with Filtering",
      "Interactive Community Event Calendar & RSVP",
      "Secure Online Tithes & Offerings Gateway",
      "Weekly Digital Bulletin & Announcement Hub"
    ],
    metrics: [
      { label: "Online Viewers", value: "10k/mo" },
      { label: "Digital Giving Growth", value: "+45%" },
      { label: "Uptime", value: "99.9%" }
    ],
    client: "Grace Fellowship Church",
    year: "2024"
  },
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    category: "ecommerce",
    categoryLabel: "Online Storefront",
    description: "An online shopping solution with modern user experience.",
    longDescription: "A high-conversion e-commerce platform crafted for tech & lifestyle retailers. Features dynamic product filtering, real-time inventory counter, instant cart drawer, discount coupon engine, and seamless multi-currency checkout.",
    image: ecommerceImg,
    techStack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Stripe", "MongoDB"],
    features: [
      "Lightning-fast product search & side filter",
      "Instant slide-out shopping cart drawer",
      "Multi-Currency & Regional Shipping Tax Calculator",
      "Automated Email Receipt & Order Tracking System"
    ],
    metrics: [
      { label: "Checkout Conversion", value: "+38%" },
      { label: "Page Speed Score", value: "98/100" },
      { label: "Orders Processed", value: "15,000+" }
    ],
    client: "Aura Tech Store",
    year: "2025"
  },
  {
    id: "real-estate",
    title: "Real Estate Website",
    category: "web-app",
    categoryLabel: "Property Platform",
    description: "A property showcase platform for customers and agents.",
    longDescription: "A sleek real estate portal connecting home buyers with verified property listings and realtors. Features interactive map search, virtual property tours, mortgage calculator, agent appointment booking, and instant lead capture forms.",
    image: realEstateImg,
    techStack: ["React", "TypeScript", "Tailwind CSS", "Google Maps API", "Express"],
    features: [
      "Interactive Map Search with Radius Filtering",
      "High-Res Photo & Virtual Tour Galleries",
      "Built-in Mortgage & Monthly Payment Calculator",
      "Instant Agent Inquiry & Tour Booking Module"
    ],
    metrics: [
      { label: "Property Inquiries", value: "+120%" },
      { label: "Active Listings", value: "850+" },
      { label: "Load Time", value: "0.9s" }
    ],
    client: "Horizon Realty Group",
    year: "2025"
  }
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Technical Excellence",
    description: "We write clean, efficient, maintainable code following modern industry best practices and architecture standards.",
    iconName: "ShieldCheck"
  },
  {
    title: "Client-Centric Solutions",
    description: "We focus on solving real business challenges to ensure every project delivers tangible ROI and measurable growth.",
    iconName: "HeartHandshake"
  },
  {
    title: "Innovation & Speed",
    description: "We leverage cutting-edge tools and frameworks to deliver fast, futuristic web experiences without compromising stability.",
    iconName: "Zap"
  },
  {
    title: "Uncompromising Quality",
    description: "From pixel-perfect UI designs to rigorous security testing, we refine every detail before final launch.",
    iconName: "Award"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "tech",
    title: "Modern Technology",
    desc: "We utilize cutting-edge stack components like React, Next.js, Node.js, and Cloud infrastructures to guarantee high speed, security, and scalability.",
    icon: "Cpu",
    badge: "Stack Expertise"
  },
  {
    id: "business",
    title: "Business-Focused Solutions",
    desc: "We don't just write code — we design digital strategies focused on user conversion, client retention, and revenue growth.",
    icon: "Target",
    badge: "ROI Driven"
  },
  {
    id: "responsive",
    title: "Responsive Design",
    desc: "Every website and application we build looks flawless on smartphones, tablets, laptops, and ultra-wide desktop monitors.",
    icon: "Smartphone",
    badge: "100% Adaptive"
  },
  {
    id: "affordable",
    title: "Affordable Development",
    desc: "We offer transparent, competitive pricing tailored for startups, small businesses, and growing enterprises without hidden fees.",
    icon: "DollarSign",
    badge: "Transparent Cost"
  },
  {
    id: "support",
    title: "Reliable Support",
    desc: "Our relationship doesn't end at launch. We provide ongoing maintenance, security updates, and technical assistance.",
    icon: "Clock",
    badge: "24/7 Care"
  }
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter Website",
    tagline: "Ideal for small businesses and personal brands looking for an elegant online presence.",
    price: "$150",
    features: [
      "3–5 Fully Customized Pages",
      "Mobile Responsive Design",
      "Contact Form & Lead Capture",
      "Fast Speed & Image Optimization",
      "Social Media Links & WhatsApp Integration",
      "Basic SEO Setup & Search Submission",
      "1 Month Free Technical Support"
    ],
    notIncluded: [
      "Database Integration",
      "User Account Authentication",
      "E-commerce Shopping Cart"
    ],
    ctaText: "Request Starter Package"
  },
  {
    id: "business",
    name: "Business Website",
    tagline: "Perfect for growing companies needing advanced features, multiple pages, and lead funnels.",
    price: "$300",
    popular: true,
    features: [
      "Professional Custom UI/UX Design",
      "Up to 10 Dynamic Pages",
      "Advanced On-Page SEO Setup",
      "Business Features (Blog, Gallery, Reviews)",
      "Newsletter Subscription Setup",
      "Google Analytics & Conversion Tracking",
      "Interactive Contact & Quote Forms",
      "3 Months Free Support & Maintenance"
    ],
    notIncluded: [
      "Complex Custom Backend API"
    ],
    ctaText: "Request Business Package"
  },
  {
    id: "custom-app",
    name: "Custom Web Application",
    tagline: "Tailored for SaaS products, complex portals, platforms, and e-commerce applications.",
    price: "$500",
    features: [
      "Custom Frontend & Backend Architecture",
      "Database Integration (SQL / Firestore)",
      "Secure User Accounts & Auth System",
      "E-Commerce or Custom Business Workflows",
      "Admin Dashboard & Management Console",
      "RESTful API & Third-Party Integrations",
      "Payment Gateway Integration (Stripe/Paystack)",
      "6 Months Support & Performance Updates"
    ],
    ctaText: "Request Custom App Quote"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "David Adeleke",
    role: "Director of Operations",
    company: "St. Mark Educational Academy",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    content: "WILLSTECH completely revolutionized our school management workflow. Parents can now track student progress effortlessly online. Professional, punctual, and highly skilled!",
    rating: 5,
    projectType: "School Management System"
  },
  {
    id: "2",
    name: "Sarah Jenkins",
    role: "Founder & CEO",
    company: "Aura Boutique & Tech",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    content: "Our online store conversions jumped by 40% after WILLSTECH rebuilt our e-commerce platform. The website is blazingly fast and customers love the cart user interface.",
    rating: 5,
    projectType: "E-commerce Platform"
  },
  {
    id: "3",
    name: "Pastor Michael O.",
    role: "Head Administrator",
    company: "Grace Fellowship Ministry",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    content: "The sermon streaming platform and donation portal built by WILLSTECH exceeded our expectations. Our global church community stays connected effortlessly every week.",
    rating: 5,
    projectType: "Church Community Website"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines depend on scope. Starter websites usually take 3 to 5 business days, Business websites take 7 to 14 days, and custom web applications take 2 to 4 weeks.",
    category: "timeline"
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Yes! Every WILLSTECH project includes complimentary technical support (1 to 6 months based on package). We also offer affordable monthly maintenance plans for server updates, backups, and content updates.",
    category: "general"
  },
  {
    question: "Will my website look good on mobile devices?",
    answer: "Absolutely. Every website and application we craft is built mobile-first, ensuring 100% responsive fluid layouts across smartphones, tablets, laptops, and 4K displays.",
    category: "technical"
  },
  {
    question: "Can I upgrade my package later as my business grows?",
    answer: "Yes, our modular code architecture makes it simple to scale up. You can start with a Starter website and easily add custom databases, e-commerce, or user authentication later.",
    category: "pricing"
  },
  {
    question: "How do we get started on a project?",
    answer: "Simply click 'Get a Free Consultation' or fill out the contact form below. We will discuss your vision, review your requirements, provide a transparent quotation, and begin development right away!",
    category: "general"
  }
];

export const TECH_STACK: TechStackItem[] = [
  { name: "React", category: "frontend", iconName: "Atom", description: "Modern dynamic user interfaces", level: "Expert" },
  { name: "Next.js", category: "frontend", iconName: "Layers", description: "SSR & SSG web applications", level: "Expert" },
  { name: "TypeScript", category: "frontend", iconName: "FileCode", description: "Type-safe robust frontend & backend", level: "Expert" },
  { name: "Tailwind CSS", category: "frontend", iconName: "Palette", description: "Utility-first responsive design", level: "Expert" },
  { name: "Node.js & Express", category: "backend", iconName: "Server", description: "Fast, scalable backend APIs", level: "Expert" },
  { name: "PostgreSQL", category: "database", iconName: "Database", description: "Relational database architecture", level: "Advanced" },
  { name: "Firebase", category: "database", iconName: "Flame", description: "Realtime database & Auth systems", level: "Expert" },
  { name: "Cloud & Vercel", category: "cloud", iconName: "Cloud", description: "Automated CI/CD & global CDN hosting", level: "Advanced" }
];
