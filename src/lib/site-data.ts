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

export type DetailContent = {
  heading: string;
  overview: string[];
  items: { title: string; copy: string }[];
  sideTitle: string;
  sideList: string[];
};

export const SERVICE_DETAILS: Record<string, DetailContent> = {
  "web-design-development": {
    heading: "A Website Built to Turn Visitors Into Customers",
    overview: [
      "Your website is often the first conversation a customer has with your business. We design and build every site around that moment—clear messaging, fast loading pages, and a layout that guides visitors toward getting in touch or buying.",
      "From a single landing page to a full company website, you get a custom design that matches your brand, works on every screen size, and is structured so search engines can find and understand it from day one.",
    ],
    items: [
      { title: "Brand-Led Custom Design", copy: "Layouts, colors, and typography designed around your brand—no generic templates that look like everyone else." },
      { title: "Mobile-First Build", copy: "Every page is designed for phones first, then scaled up to tablets and desktops for a consistent experience." },
      { title: "Speed & Performance", copy: "Optimized images, clean code, and lightweight pages so visitors are not left waiting." },
      { title: "On-Page SEO Setup", copy: "Page titles, descriptions, headings, and site structure prepared so search engines can index your site properly." },
      { title: "Easy Content Management", copy: "Update text, images, and pages yourself through a simple admin panel, without calling a developer." },
      { title: "Lead Capture & Integrations", copy: "Contact forms, WhatsApp chat, maps, analytics, and email tools connected and tested before launch." },
    ],
    sideTitle: "Ideal for",
    sideList: [
      "Startups launching their first website",
      "Small businesses replacing an outdated site",
      "Service providers who need more enquiries",
      "Brands that want a professional online presence",
    ],
  },
  "ecommerce-development": {
    heading: "An Online Store Designed to Sell, Not Just Display",
    overview: [
      "A good online store makes buying feel effortless. We build stores where customers can find products quickly, trust the checkout, and come back to order again.",
      "Whether you are opening your first store or moving an existing one to a better platform, we handle the storefront design, product setup, payments, shipping rules, and the back-office tools you need to run orders every day.",
    ],
    items: [
      { title: "Custom Storefront Design", copy: "Product, category, and cart pages designed around how your customers actually shop." },
      { title: "Secure Checkout & Payments", copy: "Card payments, bank transfer, cash on delivery, and local gateways set up with a smooth, trustworthy checkout." },
      { title: "Product & Inventory Management", copy: "Add products, variants, and stock levels in bulk, with low-stock alerts so you never oversell." },
      { title: "Order & Shipping Workflow", copy: "Order tracking, shipping rates, and customer notifications handled from one dashboard." },
      { title: "Discounts & Promotions", copy: "Coupons, bundles, and seasonal offers you can launch yourself whenever you need a sales boost." },
      { title: "Sales Reports & Analytics", copy: "See your best sellers, revenue trends, and abandoned carts so you know where to focus next." },
    ],
    sideTitle: "Ideal for",
    sideList: [
      "Retailers moving their shop online",
      "Brands selling directly to customers",
      "Businesses outgrowing social-media selling",
      "Stores that need a faster, cleaner checkout",
    ],
  },
  "custom-software-automation": {
    heading: "Software That Fits the Way Your Business Works",
    overview: [
      "Off-the-shelf tools rarely match how a business really runs. We build web applications, mobile apps, and automated workflows around your exact process—so your team spends less time on spreadsheets and repetitive data entry.",
      "We start by mapping how work moves through your business today, then design a system that removes the bottlenecks and connects the tools you already rely on.",
    ],
    items: [
      { title: "Custom Web Applications", copy: "Dashboards, portals, and internal tools built for your team’s daily tasks, accessible from any browser." },
      { title: "Mobile App Development", copy: "Android and iOS apps for your customers or field staff, connected to the same data as your office systems." },
      { title: "Workflow Automation", copy: "Approvals, reminders, invoicing, and reporting that run automatically instead of by hand." },
      { title: "API & CRM Integrations", copy: "Connect your CRM, accounting, payment, and messaging tools so information flows without double entry." },
      { title: "ERP & Business Systems", copy: "Sales, inventory, accounts, and HR brought together in one system with role-based access." },
      { title: "Support & Ongoing Improvements", copy: "Training for your team, technical support after launch, and new features as your business grows." },
    ],
    sideTitle: "Ideal for",
    sideList: [
      "Teams buried in spreadsheets and manual work",
      "Businesses with a process no ready-made tool fits",
      "Companies that need their systems to talk to each other",
      "Founders turning an idea into a working product",
    ],
  },
  "digital-marketing": {
    heading: "Marketing That Brings Buyers, Not Just Clicks",
    overview: [
      "A great website or product still needs the right people to find it. Our in-house marketing team combines search engine optimization with paid campaigns to bring you visitors who are ready to enquire or buy.",
      "Every campaign is tracked, so you can see where your leads come from, what they cost, and which channels deserve more of your budget.",
    ],
    items: [
      { title: "Search Engine Optimization", copy: "Technical fixes, keyword research, and content improvements that help your pages rank for what customers search." },
      { title: "Google & Search Ads", copy: "Targeted pay-per-click campaigns that put you in front of people actively looking for your service." },
      { title: "Social Media Advertising", copy: "Facebook, Instagram, and LinkedIn campaigns built around your audience and your offer." },
      { title: "Lead Generation Funnels", copy: "Landing pages, forms, and follow-up sequences designed to turn interest into real enquiries." },
      { title: "Content & Local SEO", copy: "Blog content, business listings, and review strategy that build trust in your local and global markets." },
      { title: "Reporting You Can Understand", copy: "Clear regular reports on traffic, leads, and ad spend—no jargon, just what is working." },
    ],
    sideTitle: "Ideal for",
    sideList: [
      "Businesses with a website that gets little traffic",
      "Online stores that want more orders",
      "Service providers who need a steady flow of leads",
      "Brands entering a new city or country",
    ],
  },
};

export const PRODUCT_DETAILS: Record<string, DetailContent> = {
  "retail-pos": {
    heading: "Everything Your Shop Counter Needs in One System",
    overview: [
      "Long queues, stock that does not match the shelf, and end-of-day totals that take hours—our Retail POS is built to remove those headaches. Scan, bill, and print a receipt in seconds while stock updates automatically behind the scenes.",
      "It works for a single shop or several branches, giving owners a clear view of sales, stock, and profit without waiting for manual reports.",
    ],
    items: [
      { title: "Fast Barcode Billing", copy: "Scan items, apply discounts, accept cash or card, and print receipts from one simple sales screen." },
      { title: "Live Inventory Tracking", copy: "Stock levels update with every sale and purchase, with low-stock alerts before you run out." },
      { title: "Barcode & Label Printing", copy: "Create and print barcode labels for new products directly from the system." },
      { title: "Purchases & Suppliers", copy: "Record supplier bills, track payables, and see purchase history for every product." },
      { title: "Multi-Branch Control", copy: "Manage several outlets from one login, including stock transfers between branches." },
      { title: "Sales & Profit Reports", copy: "Daily, monthly, and product-wise reports showing sales, margins, and cashier performance." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Shorter checkout queues",
      "Fewer stock mismatches and losses",
      "Clear daily profit at a glance",
      "Easy for new staff to learn",
    ],
  },
  "restaurant-pos": {
    heading: "Run the Floor, Kitchen, and Counter From One Screen",
    overview: [
      "During a busy service, every missed ticket or wrong order costs you. Our Restaurant POS connects waiters, the kitchen, and the cashier so orders move from table to plate to bill without confusion.",
      "It handles dine-in, takeaway, and delivery in the same system, and keeps track of ingredients so your menu and stock stay in step.",
    ],
    items: [
      { title: "Table & Order Management", copy: "Open tables, add or split orders, move guests, and merge bills with a few taps." },
      { title: "Kitchen Order Tickets (KOT)", copy: "Orders reach the kitchen instantly on a screen or printer, organized by station." },
      { title: "Takeaway & Delivery Billing", copy: "Handle counter and delivery orders with customer details, rider assignment, and delivery charges." },
      { title: "Menu & Recipe Inventory", copy: "Link menu items to ingredients so stock is deducted automatically with each order." },
      { title: "Deals, Discounts & Taxes", copy: "Set up combo deals, happy-hour pricing, service charges, and taxes once and apply them automatically." },
      { title: "Shift & Sales Reports", copy: "Close each shift with cash summaries and see best-selling items and peak hours." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Faster service during rush hours",
      "Fewer wrong or missed orders",
      "Better control of food cost and wastage",
      "One system for dine-in, takeaway, and delivery",
    ],
  },
  "real-estate-erp": {
    heading: "Complete Control Over Plots, Payments, and Projects",
    overview: [
      "Managing hundreds of plots, installment plans, and client files on paper or spreadsheets leads to errors and disputes. Our Real Estate ERP keeps every booking, payment, and document in one organized, searchable system.",
      "Developers, agencies, and housing societies use it to see which units are available, who owes what, and how each project is progressing—at any moment.",
    ],
    items: [
      { title: "Plot & Unit Inventory", copy: "Track every plot, apartment, or shop by block, size, status, and price on a clear inventory view." },
      { title: "Installment Plans & Billing", copy: "Create payment plans, generate installment schedules, and send due reminders automatically." },
      { title: "Client Ledgers", copy: "A complete statement for each client showing bookings, payments received, and outstanding balances." },
      { title: "Agent & Dealer Commissions", copy: "Calculate commissions and rebates per sale and keep a record of what has been paid." },
      { title: "Transfers & Documentation", copy: "Record ownership transfers, allotment letters, and file documents against each unit." },
      { title: "Project Accounts & Reports", copy: "Recovery reports, receivables, expenses, and project milestones for management review." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "No more lost files or duplicate bookings",
      "Faster recovery of pending installments",
      "Transparent records for clients and partners",
      "A live picture of every project",
    ],
  },
  "school-management": {
    heading: "A Paperless Office for Your Entire School",
    overview: [
      "From admissions to report cards, schools handle an enormous amount of paperwork. Our School Management System brings students, fees, attendance, and exams into one place so your staff can focus on teaching.",
      "Administrators, teachers, and parents each get the information they need, when they need it, without chasing registers or files.",
    ],
    items: [
      { title: "Admissions & Student Records", copy: "Register new students, store their documents, and manage classes and sections easily." },
      { title: "Fee Management", copy: "Generate fee vouchers, record payments, apply concessions, and track defaulters." },
      { title: "Attendance Tracking", copy: "Mark daily attendance for students and staff, with automatic absence alerts to parents." },
      { title: "Exams & Result Cards", copy: "Enter marks, calculate grades, and print result cards and class-wise performance sheets." },
      { title: "Parent Communication", copy: "Share notices, homework, and progress updates with parents by SMS or a parent portal." },
      { title: "Staff & Payroll", copy: "Maintain teacher profiles, timetables, and salary records in the same system." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Less paperwork for office staff",
      "Fewer missed or late fee payments",
      "Parents stay informed and involved",
      "Accurate records ready for any audit",
    ],
  },
  "clinic-system": {
    heading: "Smoother Appointments, Happier Patients",
    overview: [
      "Crowded waiting rooms and lost patient files make a clinic harder to run than it should be. Our Clinic System organizes bookings, doctor schedules, and patient records so every visit runs on time.",
      "Doctors see a patient’s full history in seconds, and front-desk staff manage the day’s queue without phone-call chaos.",
    ],
    items: [
      { title: "Online & Walk-In Booking", copy: "Patients book a slot online or at reception, with a token queue for walk-ins." },
      { title: "Doctor Schedules", copy: "Set working days, timings, and slot lengths for each doctor and avoid double bookings." },
      { title: "Digital Prescriptions", copy: "Write and print clear prescriptions with saved medicines, dosages, and advice templates." },
      { title: "Patient History", copy: "Past visits, diagnoses, prescriptions, and attached reports available in one patient profile." },
      { title: "Billing & Receipts", copy: "Consultation fees, procedures, and payments recorded with printed or digital receipts." },
      { title: "Reminders & Follow-Ups", copy: "Automatic appointment reminders and follow-up alerts that reduce no-shows." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Shorter waiting times",
      "Fewer missed appointments",
      "Complete patient records at hand",
      "A calmer, more organized front desk",
    ],
  },
  "lab-management": {
    heading: "From Sample Collection to Report Delivery, Fully Tracked",
    overview: [
      "In a diagnostic lab, accuracy and speed matter equally. Our Lab Management System tracks each sample from the moment it is collected until the report reaches the patient, reducing mix-ups and delays.",
      "Patients and referring doctors receive reports digitally, while you keep a clear record of tests, billing, and referrals.",
    ],
    items: [
      { title: "Patient Registration & Billing", copy: "Register patients, select tests or packages, and print a receipt with a tracking number." },
      { title: "Sample Tracking", copy: "Follow each sample through collection, processing, and completion with status updates." },
      { title: "Barcode Labeling", copy: "Print barcode labels for sample tubes so every sample is matched to the right patient." },
      { title: "Report Generation", copy: "Enter results into ready-made templates with reference ranges and automatic flags for abnormal values." },
      { title: "Digital Report Delivery", copy: "Send finished reports by SMS, WhatsApp, or email, or let patients download them online." },
      { title: "Referrals & Collection Points", copy: "Manage referring doctors, panel clients, and multiple collection centers from one system." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Fewer sample mix-ups",
      "Faster report turnaround",
      "Less printing and counter traffic",
      "Full traceability for every test",
    ],
  },
  "pharmacy-management": {
    heading: "Accurate Stock and Fast Billing at the Counter",
    overview: [
      "A pharmacy carries thousands of items with different batches and expiry dates. Our Pharmacy Management System keeps that stock accurate while your counter staff bill customers in seconds.",
      "You always know what is in stock, what is about to expire, and what needs to be reordered—before it affects your sales.",
    ],
    items: [
      { title: "Batch & Expiry Tracking", copy: "Every medicine is tracked by batch and expiry date, with stock sold in the right order." },
      { title: "Expiry & Low-Stock Alerts", copy: "Get warned ahead of time about near-expiry items and products running low." },
      { title: "Fast Counter Billing", copy: "Search by name, formula, or barcode and bill by pack, strip, or single unit." },
      { title: "Supplier Purchases & Returns", copy: "Record purchase invoices, track supplier balances, and manage returns of expired stock." },
      { title: "Alternative Medicine Search", copy: "Find substitutes with the same formula when a requested brand is out of stock." },
      { title: "Sales & Stock Reports", copy: "Daily sales, profit, stock value, and fast-moving items available in clear reports." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Less loss from expired medicines",
      "Quicker service at the counter",
      "Accurate stock without manual counts",
      "Clear view of supplier dues",
    ],
  },
  "invoice-billing": {
    heading: "Professional Invoices and Clear Cash Flow, Without the Hassle",
    overview: [
      "Chasing payments and keeping track of who owes what should not take up your working day. Our Invoice & Billing Software lets you create branded invoices in moments and see your business finances at a glance.",
      "It is simple enough for freelancers and powerful enough for growing teams that need to track clients, expenses, and taxes properly.",
    ],
    items: [
      { title: "Branded Invoices & Quotes", copy: "Create invoices and quotations with your logo, terms, and tax details in a few clicks." },
      { title: "Payment Tracking", copy: "See paid, pending, and overdue invoices instantly, with reminders for late payers." },
      { title: "Expense Management", copy: "Record business expenses by category and attach receipts for clean records." },
      { title: "Clients & Products", copy: "Save customer details and your regular items or services for faster invoicing." },
      { title: "Recurring Invoices", copy: "Set up repeat billing for retainers and subscriptions so invoices go out on schedule." },
      { title: "Reports & Tax Summaries", copy: "Income, expense, and tax reports that make month-end and year-end much easier." },
    ],
    sideTitle: "Key benefits",
    sideList: [
      "Get paid faster",
      "Look professional to every client",
      "Know your cash position any day",
      "Spend less time on paperwork",
    ],
  },
};
