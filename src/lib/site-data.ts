import {
  Globe,
  ShoppingCart,
  Workflow,
  TrendingUp,
  ScanBarcode,
  UtensilsCrossed,
  Building2,
  GraduationCap,
  Stethoscope,
  FlaskConical,
  Pill,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";

export const CONTACT = {
  email: "hello@logixbit.com",
  phone: "+92-345-4581195",
  tel: "tel:+923454581195",
  whatsapp: "https://wa.me/923454581195",
};

export type Service = {
  slug: string;
  navTitle: string;
  title: string;
  short: string;
  copy: string;
  highlights: string[];
  cta: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "web-design-development",
    navTitle: "Custom Website Design & Development",
    title: "Custom Website Design & Development",
    short: "Fast, mobile-first, SEO-ready websites.",
    copy: "Win more customers online with a fast, mobile-first, and SEO-optimized website tailored to your brand. Ideal for startups and small businesses looking for high-converting design on a smart budget.",
    highlights: ["Conversion-Focused UI/UX", "Fast & Mobile-Responsive", "SEO-Ready Architecture"],
    cta: "Explore Web Packages",
    icon: Globe,
  },
  {
    slug: "ecommerce-development",
    navTitle: "E-Commerce Store Development",
    title: "E-Commerce Store Development",
    short: "Online stores built for repeat sales.",
    copy: "Launch and scale a high-converting online store built for effortless browsing and repeat sales. From custom storefronts to secure checkout integrations, we engineer e-commerce platforms that drive revenue.",
    highlights: ["Custom Online Stores", "Secure Payment Integration", "Inventory & Order Sync"],
    cta: "Build Your Online Store",
    icon: ShoppingCart,
  },
  {
    slug: "custom-software-automation",
    navTitle: "Custom Software, Mobile Apps & Automation",
    title: "Custom Software, Apps & Business Automation",
    short: "Business apps and workflows built around you.",
    copy: "Streamline operations and eliminate repetitive tasks with scalable business applications, mobile apps, and smart workflow automation built around your exact needs.",
    highlights: [
      "Web & Mobile App Development",
      "Business Process Automation",
      "Custom API & CRM Integrations",
    ],
    cta: "Automate Your Business",
    icon: Workflow,
  },
  {
    slug: "digital-marketing",
    navTitle: "Results-Driven Digital Marketing",
    title: "Results-Driven Digital Marketing",
    short: "SEO and ads that bring qualified leads.",
    copy: "Turn your digital product into a predictable growth engine. Our in-house marketing team pairs technical SEO with targeted ad campaigns to bring qualified leads and buyers worldwide.",
    highlights: [
      "Search Engine Optimization (SEO)",
      "PPC & Social Media Ads",
      "Lead Generation Funnels",
    ],
    cta: "Grow Your Traffic",
    icon: TrendingUp,
  },
];

export type Product = {
  slug: string;
  title: string;
  bestFor: string;
  copy: string;
  features: string[];
  icon: LucideIcon;
};

export const PRODUCTS: Product[] = [
  {
    slug: "retail-pos",
    title: "Retail POS System",
    bestFor: "Retail Stores, Supermarkets & Boutiques",
    copy: "Speed up checkouts, track real-time stock levels, manage barcodes, and view daily profit reports with an easy-to-use retail point-of-sale system.",
    features: ["Fast checkout", "Real-time stock levels", "Barcode management", "Daily profit reports"],
    icon: ScanBarcode,
  },
  {
    slug: "restaurant-pos",
    title: "Restaurant POS & Order Management",
    bestFor: "Restaurants, Cafes & Cloud Kitchens",
    copy: "Manage table orders, kitchen display tickets (KOT), delivery billing, and menu inventory effortlessly from a single fast dashboard.",
    features: ["Table orders", "Kitchen display tickets (KOT)", "Delivery billing", "Menu inventory"],
    icon: UtensilsCrossed,
  },
  {
    slug: "real-estate-erp",
    title: "Real Estate ERP",
    bestFor: "Property Developers, Agencies & Housing Societies",
    copy: "Track plot inventory, installment schedules, client ledgers, agent commissions, and project milestones in one centralized real estate management platform.",
    features: [
      "Plot inventory",
      "Installment schedules",
      "Client ledgers",
      "Agent commissions",
      "Project milestones",
    ],
    icon: Building2,
  },
  {
    slug: "school-management",
    title: "School Management System",
    bestFor: "Schools, Academies & Educational Institutes",
    copy: "Digitally manage student admissions, fee billing, attendance, exam results, and parent-teacher communication without paperwork bottlenecks.",
    features: [
      "Student admissions",
      "Fee billing",
      "Attendance",
      "Exam results",
      "Parent-teacher communication",
    ],
    icon: GraduationCap,
  },
  {
    slug: "clinic-system",
    title: "Clinic Appointment & Patient System",
    bestFor: "Clinics, Private Practices & Outpatient Centers",
    copy: "Simplify online patient bookings, doctor schedules, digital prescriptions, and patient visit histories to reduce waiting times and no-shows.",
    features: [
      "Online patient bookings",
      "Doctor schedules",
      "Digital prescriptions",
      "Patient visit histories",
    ],
    icon: Stethoscope,
  },
  {
    slug: "lab-management",
    title: "Lab Management System (LIMS)",
    bestFor: "Diagnostic Labs & Pathology Centers",
    copy: "Automate sample tracking, test report generation, barcode labeling, and instant digital report delivery for patients and doctors.",
    features: [
      "Sample tracking",
      "Test report generation",
      "Barcode labeling",
      "Instant digital report delivery",
    ],
    icon: FlaskConical,
  },
  {
    slug: "pharmacy-management",
    title: "Pharmacy Management System",
    bestFor: "Pharmacies & Medical Stores",
    copy: "Stay in full control of medicine batches, expiry alerts, supplier purchases, and fast counter billing with built-in stock accuracy.",
    features: ["Medicine batches", "Expiry alerts", "Supplier purchases", "Fast counter billing"],
    icon: Pill,
  },
  {
    slug: "invoice-billing",
    title: "Smart Invoice & Billing Software",
    bestFor: "Small Businesses, Freelancers & Service Providers",
    copy: "Create professional branded invoices in seconds, track pending payments, manage expenses, and keep your small business cash flow organized.",
    features: [
      "Branded invoices in seconds",
      "Pending payment tracking",
      "Expense management",
      "Cash flow overview",
    ],
    icon: ReceiptText,
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All Projects",
  "Web & E-Commerce",
  "POS & Retail",
  "Real Estate & ERP",
  "Healthcare & SaaS",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type CaseStudy = {
  id: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  title: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  mock: "erp" | "pos" | "clinic";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "housing-erp",
    category: "Real Estate & ERP",
    title: "Housing Society & Plot Management ERP",
    outcome:
      "Automated installment billing and plot inventory across 2,500+ residential plots, reducing manual accounting time by 65%.",
    metric: "65%",
    metricLabel: "less manual accounting time",
    mock: "erp",
  },
  {
    id: "retail-pos",
    category: "POS & Retail",
    title: "Multi-Branch Retail & Supermarket POS",
    outcome:
      "Real-time barcode inventory sync and fast counter billing across 12 retail locations with zero stock discrepancies.",
    metric: "12",
    metricLabel: "retail locations in sync",
    mock: "pos",
  },
  {
    id: "lab-portal",
    category: "Healthcare & SaaS",
    title: "Diagnostic Lab & Clinic Patient Portal",
    outcome:
      "Online appointment scheduling and automated digital lab report delivery, cutting patient wait times by 40%.",
    metric: "40%",
    metricLabel: "shorter patient wait times",
    mock: "clinic",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    copy: "Start with a free, no-obligation consultation where we learn your business goals, target audience, budget, and timeline—recommending either a custom build or a ready-to-launch solution.",
    deliverable: "Free Strategy Call & Scope Alignment",
  },
  {
    number: "02",
    title: "Plan & Design",
    copy: "Receive a transparent proposal, clear milestone roadmap, and interactive wireframes—followed by clean, pixel-perfect UI/UX designs you review and approve before coding begins.",
    deliverable: "Fixed Roadmap & Approved Designs",
  },
  {
    number: "03",
    title: "Build & Test",
    copy: "Our engineers build your product using agile sprints with weekly live demos, so you see real progress, test features early, and share feedback at every stage.",
    deliverable: "Weekly Demos & Rigorous QA Testing",
  },
  {
    number: "04",
    title: "Launch & Grow",
    copy: "We handle a smooth deployment, team training, and ongoing technical support—paired with results-driven SEO and digital marketing to help you attract customers fast.",
    deliverable: "Smooth Go-Live, Training & Growth Support",
  },
];

export const STATS = [
  { value: "10+", label: "Years Industry Experience" },
  { value: "500+", label: "Satisfied Clients Worldwide" },
  { value: "3", label: "Global Offices (Pakistan & Spain)" },
  { value: "8+", label: "Ready-to-Deploy Software Products" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Logixbit has helped my firm tremendously with their web and business automation services. They are very professional, responsive, and understand the industry.",
    name: "Lisa",
    role: "Broadway",
  },
  {
    quote:
      "I have been using their services for three months now. They helped my business grow and saved us significant operational costs.",
    name: "Mike Samson",
    role: "Quality TeamLead",
  },
  {
    quote:
      "As an agency owner, we do most of our development business with Logixbit. They always deliver high-quality work, even on tight deadlines.",
    name: "Nick Thomson",
    role: "CraftyTech",
  },
];

export const OFFICES = [
  { city: "Mandi Bahauddin", address: "Basement Nawaz Plaza, Opp Ghosia Masjid, PK 50400" },
  { city: "Islamabad", address: "Sector G-11 Markaz, Pakistan" },
  { city: "Barcelona", address: "Calle Lluc, Bajos, Spain" },
];

export const FOOTER_SERVICES: { label: string; slug: string }[] = [
  { label: "Custom Website Design & Development", slug: "web-design-development" },
  { label: "E-Commerce Store Development", slug: "ecommerce-development" },
  { label: "Business Application & ERP Solutions", slug: "custom-software-automation" },
  { label: "Custom Software & Automation", slug: "custom-software-automation" },
  { label: "Mobile App Development", slug: "custom-software-automation" },
  { label: "Digital Marketing & SEO", slug: "digital-marketing" },
];
