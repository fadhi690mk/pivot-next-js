/**
 * Sub-Services Data - Detailed information for each subcategory
 * Each sub-service has its own comprehensive detail page
 */

import { LucideIcon, Plane, Building2, FileText, Scale, Stamp, Languages, Code, Briefcase, Users, Shield, Home, UserCheck, Globe, Clock, FileCheck, Heart, Baby, Wallet, Car, RefreshCw, XCircle, ArrowRightLeft, Building, Landmark, ScrollText, BadgeCheck, Gavel, BookOpen, PenTool, Award, GraduationCap, FileSignature, Flag, FileType, Monitor, Smartphone, Settings, Cloud, ShoppingCart, Palette, Wrench, Server, Mail, Lock, Database, ClipboardCheck, MapPin, Anchor, Trophy, ShieldCheck } from "lucide-react";

// ============================================
// TYPE DEFINITIONS
// ============================================
export interface SubServiceStep {
  step: number;
  title: string;
  description: string;
  timeline?: string;
  documents?: string[];
}

export interface SubServicePriceTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface SubServiceFAQ {
  question: string;
  answer: string;
}

export interface SubServiceData {
  id: string;
  parentSlug: string;
  slug: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  heroImage: string;
  
  // Core content
  benefits: string[];
  requiredDocuments: string[];
  processSteps: SubServiceStep[];
  timeline: string;
  deliverables: string[];
  
  // Pricing
  priceTiers: SubServicePriceTier[];
  startingPrice: string;
  offerBadge?: string;
  
  // FAQ
  faqs: SubServiceFAQ[];
  
  // Eligibility
  eligibility?: string[];
  
  // SEO
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

// ============================================
// VISA SUB-SERVICES DATA
// ============================================
export const visaSubServices: SubServiceData[] = [
  {
    id: "employment-visa",
    parentSlug: "visa",
    slug: "employment-visa",
    icon: Briefcase,
    title: "Employment Visa",
    tagline: "Start Your Career Journey in the UAE",
    description: "Work visa for employees sponsored by UAE companies with full residency benefits.",
    longDescription: "The UAE Employment Visa is your gateway to working legally in the Emirates. This visa allows foreign nationals to work for UAE-based companies under a valid employment contract. Our expert team handles the entire process from entry permit to final visa stamping, ensuring a smooth transition to your new career in the UAE.",
    heroImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=600&fit=crop",
    
    benefits: [
      "Legal right to work and reside in UAE",
      "Access to UAE banking and financial services",
      "Ability to sponsor family members",
      "Emirates ID for government services",
      "Access to UAE healthcare system",
      "Multiple re-entry during validity",
      "Path to long-term residency",
      "No income tax on salary"
    ],
    
    requiredDocuments: [
      "Valid passport (minimum 6 months validity)",
      "Passport-size photographs (white background)",
      "Attested educational certificates",
      "Employment contract (signed)",
      "Company trade license copy",
      "Establishment card",
      "Health insurance",
      "Medical fitness test results"
    ],
    
    processSteps: [
      { step: 1, title: "Job Offer & Contract", description: "Receive and sign employment offer from UAE company", timeline: "Varies", documents: ["Employment contract", "Offer letter"] },
      { step: 2, title: "Entry Permit Application", description: "Employer applies for your entry permit through immigration", timeline: "2-3 Days", documents: ["Passport copy", "Photographs", "Job offer"] },
      { step: 3, title: "Entry to UAE", description: "Travel to UAE using the entry permit (valid for 60 days)", timeline: "1 Day" },
      { step: 4, title: "Medical Fitness Test", description: "Complete medical examination at approved health center", timeline: "1-2 Days", documents: ["Passport", "Entry permit"] },
      { step: 5, title: "Emirates ID Biometrics", description: "Provide biometrics at authorized typing center", timeline: "1 Day", documents: ["Passport", "Medical results"] },
      { step: 6, title: "Visa Stamping", description: "Final visa stamp on passport confirming residency", timeline: "2-3 Days", documents: ["All previous documents"] }
    ],
    
    timeline: "7-10 working days",
    
    deliverables: [
      "Entry permit (electronic)",
      "Medical fitness certificate",
      "Emirates ID application",
      "Residence visa stamp on passport",
      "Labor card",
      "Welcome kit with UAE essentials guide"
    ],
    
    priceTiers: [
      {
        name: "Standard",
        price: "AED 2,500",
        description: "Basic employment visa processing",
        features: ["Entry permit application", "Basic document guidance", "Medical test booking", "Visa stamping", "Email support"]
      },
      {
        name: "Express",
        price: "AED 4,000",
        description: "Fast-track processing",
        features: ["Everything in Standard", "Priority processing", "Emirates ID expedited", "Airport pickup", "WhatsApp support", "Document collection"],
        popular: true
      },
      {
        name: "VIP",
        price: "AED 6,500",
        description: "Complete concierge service",
        features: ["Everything in Express", "Dedicated case manager", "Same-day medical booking", "Door-to-door service", "24/7 support", "Family visa assistance"]
      }
    ],
    
    startingPrice: "AED 2,500",
    offerBadge: "Express Available",
    
    eligibility: [
      "Valid job offer from UAE-registered company",
      "Age between 18-65 years",
      "No criminal record",
      "Medically fit",
      "Educational qualifications matching job role",
      "Company must have valid establishment card"
    ],
    
    faqs: [
      { question: "How long is an employment visa valid?", answer: "Employment visas are typically valid for 2-3 years, depending on the emirate and employer. The visa can be renewed upon expiry." },
      { question: "Can I change employers on an employment visa?", answer: "Yes, you can change employers. The process requires canceling your current visa and obtaining a new one from the new employer. No-objection certificates may be required." },
      { question: "What happens if I lose my job?", answer: "You have a 30-day grace period after visa cancellation to find a new job, change your visa status, or leave the UAE. This can be extended in certain cases." },
      { question: "Can my family join me on an employment visa?", answer: "Yes, once your employment visa is stamped, you can sponsor your spouse, children, and parents (with certain conditions) for family residence visas." },
      { question: "Is there a minimum salary requirement?", answer: "To sponsor a family, you typically need a minimum salary of AED 4,000 or AED 3,000 + accommodation. For the visa itself, there's no minimum." }
    ],
    
    metaTitle: "UAE Employment Visa | Work Visa Dubai | Fast Processing",
    metaDescription: "Get your UAE employment visa processed in 7-10 days. Expert handling of work permits, labor cards, and residency visas. 99% approval rate. Free consultation.",
    keywords: ["UAE employment visa", "work visa Dubai", "UAE work permit", "Dubai job visa", "labor card UAE"]
  },
  {
    id: "visit-visa",
    parentSlug: "visa",
    slug: "visit-visa",
    icon: Globe,
    title: "Visit Visa",
    tagline: "Explore the Emirates with Ease",
    description: "Short and long-term tourist visas for UAE entry with flexible durations.",
    longDescription: "Whether you're visiting for tourism, business meetings, or visiting family, our UAE Visit Visa service provides hassle-free entry to the Emirates. We offer 30-day, 60-day, and 90-day options with single or multiple entry permits, processed within 24-48 hours.",
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=600&fit=crop",
    
    benefits: [
      "Quick processing (24-48 hours)",
      "Multiple duration options (30/60/90 days)",
      "Single and multiple entry options",
      "No sponsor required for many nationalities",
      "Extension possible inside UAE",
      "Valid for all UAE emirates",
      "Business and tourist purposes",
      "No deposit required"
    ],
    
    requiredDocuments: [
      "Valid passport (minimum 6 months validity)",
      "Passport-size photograph",
      "Flight itinerary",
      "Hotel booking (if applicable)",
      "Travel insurance (recommended)",
      "Proof of funds (for some nationalities)"
    ],
    
    processSteps: [
      { step: 1, title: "Application Submission", description: "Submit passport copy and required documents", timeline: "Same Day" },
      { step: 2, title: "Processing", description: "Immigration reviews and processes the application", timeline: "24-48 Hours" },
      { step: 3, title: "Visa Approval", description: "Receive electronic visa via email", timeline: "Same Day" },
      { step: 4, title: "Travel to UAE", description: "Present visa at UAE immigration upon arrival", timeline: "As per travel date" }
    ],
    
    timeline: "2-3 working days",
    
    deliverables: [
      "Electronic visa approval (PDF)",
      "Visa reference number",
      "Entry instructions",
      "24/7 travel support contact"
    ],
    
    priceTiers: [
      {
        name: "30-Day Single Entry",
        price: "AED 500",
        description: "Short stay visa",
        features: ["30 days validity", "Single entry", "Tourist/Business", "48-hour processing"]
      },
      {
        name: "60-Day Multi Entry",
        price: "AED 1,200",
        description: "Extended stay with flexibility",
        features: ["60 days validity", "Multiple entries", "Extendable", "Priority processing"],
        popular: true
      },
      {
        name: "90-Day Multi Entry",
        price: "AED 1,800",
        description: "Long-term visit",
        features: ["90 days validity", "Multiple entries", "Extendable", "VIP processing", "Airport assistance"]
      }
    ],
    
    startingPrice: "AED 500",
    offerBadge: "20% Off 60-Day Visa",
    
    faqs: [
      { question: "Can I extend my visit visa inside UAE?", answer: "Yes, visit visas can be extended twice for 30 days each, for a maximum stay of 90 days. Extension must be applied before visa expiry." },
      { question: "Can I work on a visit visa?", answer: "No, visit visas do not permit employment. You need an employment visa to work legally in the UAE." },
      { question: "What's the validity of a visit visa?", answer: "The visa is valid for 60 days from the issue date. You must enter UAE within this period. The stay duration starts from your entry date." },
      { question: "Do I need to book a hotel before applying?", answer: "Not necessarily, but having a hotel booking or a local sponsor's address helps with the application." }
    ],
    
    metaTitle: "UAE Visit Visa | Tourist Visa Dubai | 24-Hour Processing",
    metaDescription: "Apply for UAE tourist visa online. 30, 60, 90-day options available. Fast 24-48 hour processing. No hidden fees. Apply now!",
    keywords: ["UAE visit visa", "Dubai tourist visa", "UAE visa online", "visit visa Dubai"]
  },
  {
    id: "family-visa",
    parentSlug: "visa",
    slug: "family-visa",
    icon: Heart,
    title: "Family Visa",
    tagline: "Bring Your Loved Ones to the UAE",
    description: "Residence visa for spouse, children, and parents under your sponsorship.",
    longDescription: "Reunite with your family in the UAE through our comprehensive Family Visa service. We handle residence visas for spouses, children, and parents, ensuring your loved ones can live with you legally in the Emirates with full access to education, healthcare, and other benefits.",
    heroImage: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=600&fit=crop",
    
    benefits: [
      "Keep your family together in UAE",
      "Access to UAE education system",
      "Healthcare access for all family members",
      "Emirates ID for each family member",
      "Bank account opening eligibility",
      "Driving license eligibility",
      "Long-term stability (2-3 year validity)",
      "Multiple re-entry freedom"
    ],
    
    requiredDocuments: [
      "Sponsor's passport and visa copy",
      "Sponsor's Emirates ID",
      "Salary certificate (min AED 4,000 or AED 3,000 + accommodation)",
      "Tenancy contract (Ejari)",
      "Marriage certificate (attested for spouse)",
      "Birth certificates (attested for children)",
      "Passport photos of family members",
      "Family member's passport copies"
    ],
    
    processSteps: [
      { step: 1, title: "Eligibility Check", description: "Verify sponsor meets salary and accommodation requirements", timeline: "Same Day" },
      { step: 2, title: "Document Preparation", description: "Collect and attest all required certificates", timeline: "1-3 Days" },
      { step: 3, title: "Entry Permit Application", description: "Apply for family member's entry permit", timeline: "2-3 Days" },
      { step: 4, title: "Family Member's Entry", description: "Family member enters UAE on entry permit", timeline: "As per travel" },
      { step: 5, title: "Medical & Emirates ID", description: "Complete medical test and biometrics", timeline: "2-3 Days" },
      { step: 6, title: "Visa Stamping", description: "Final residence visa stamped on passport", timeline: "2-3 Days" }
    ],
    
    timeline: "10-14 working days",
    
    deliverables: [
      "Entry permit for each family member",
      "Medical fitness certificates",
      "Emirates ID for each member",
      "Residence visa stamps",
      "Family book update (if applicable)"
    ],
    
    priceTiers: [
      {
        name: "Single Member",
        price: "AED 3,000",
        description: "One family member visa",
        features: ["Entry permit", "Medical coordination", "Emirates ID", "Visa stamping", "Email support"]
      },
      {
        name: "Family Package",
        price: "AED 7,500",
        description: "Spouse + 2 children",
        features: ["All in Single Member", "3 family visas", "School enrollment help", "Priority processing", "WhatsApp support"],
        popular: true
      },
      {
        name: "Extended Family",
        price: "AED 12,000",
        description: "Parents + spouse + children",
        features: ["Everything included", "Up to 6 members", "Dedicated manager", "Door-to-door", "24/7 support"]
      }
    ],
    
    startingPrice: "AED 3,000",
    
    faqs: [
      { question: "What is the minimum salary to sponsor family?", answer: "You need a minimum salary of AED 4,000 or AED 3,000 plus company-provided accommodation to sponsor spouse and children." },
      { question: "Can I sponsor my parents?", answer: "Yes, you can sponsor parents if you earn at least AED 20,000/month and have adequate accommodation. Parents get 1-year renewable visas." },
      { question: "Up to what age can children be sponsored?", answer: "Sons can be sponsored until age 18 (25 if studying). Daughters can be sponsored until they get married." },
      { question: "Does my spouse need a medical test?", answer: "Yes, all family members above 18 years need to complete a medical fitness test at an approved health center." }
    ],
    
    metaTitle: "UAE Family Visa | Sponsor Spouse & Children | Family Residence Visa Dubai",
    metaDescription: "Sponsor your family in UAE. Get residence visas for spouse, children, and parents. Complete family visa service with 99% success rate. Free eligibility check.",
    keywords: ["UAE family visa", "spouse visa Dubai", "children visa UAE", "family residence visa", "sponsor family UAE"]
  },
  {
    id: "investor-visa",
    parentSlug: "visa",
    slug: "investor-visa",
    icon: Wallet,
    title: "Investor Visa",
    tagline: "Invest in Your Future in the UAE",
    description: "Residence visa for business owners and investors in UAE companies.",
    longDescription: "The UAE Investor Visa is designed for entrepreneurs and investors who own shares in UAE-registered companies. This visa offers long-term residency ranging from 2 to 10 years, depending on your investment value. Our expert team guides you through the entire process, from company formation to visa issuance.",
    heroImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=600&fit=crop",
    
    benefits: [
      "Long-term residency (2-10 years)",
      "Sponsor unlimited employees",
      "Sponsor family members",
      "Multiple re-entry freedom",
      "Access to Golden Visa (for eligible investors)",
      "No minimum stay requirement",
      "Full business control",
      "Tax-free income"
    ],
    
    requiredDocuments: [
      "Valid passport",
      "Company trade license",
      "Memorandum of Association",
      "Share certificate",
      "Bank statement (6 months)",
      "Office tenancy contract",
      "Passport photographs",
      "Health insurance"
    ],
    
    processSteps: [
      { step: 1, title: "Company Setup", description: "Establish or verify your UAE company ownership", timeline: "Varies" },
      { step: 2, title: "Entry Permit", description: "Apply for investor entry permit", timeline: "3-5 Days" },
      { step: 3, title: "Medical Test", description: "Complete medical fitness examination", timeline: "1-2 Days" },
      { step: 4, title: "Emirates ID", description: "Biometrics and Emirates ID application", timeline: "1-2 Days" },
      { step: 5, title: "Visa Stamping", description: "Residence visa stamped on passport", timeline: "3-5 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "Investor residence visa",
      "Emirates ID",
      "Establishment card",
      "Immigration card",
      "Investor certificate"
    ],
    
    priceTiers: [
      {
        name: "Standard Investor",
        price: "AED 5,000",
        description: "2-year investor visa",
        features: ["Investor visa processing", "Medical coordination", "Emirates ID", "Basic support"]
      },
      {
        name: "Partner Visa",
        price: "AED 8,000",
        description: "For business partners",
        features: ["Partner visa", "PRO services", "Bank account assistance", "Priority processing"],
        popular: true
      },
      {
        name: "Golden Visa",
        price: "AED 15,000",
        description: "10-year residence",
        features: ["Golden Visa application", "Full document preparation", "Family inclusion", "VIP service", "Dedicated manager"]
      }
    ],
    
    startingPrice: "AED 5,000",
    offerBadge: "Golden Visa Available",
    
    faqs: [
      { question: "What investment is needed for an investor visa?", answer: "For a standard 2-year investor visa, you need to own shares in a UAE company. For Golden Visa, you need AED 2 million in property or business investment." },
      { question: "Can I get investor visa without a physical office?", answer: "This depends on the jurisdiction. Some free zones allow flexi-desk arrangements, while mainland typically requires a physical office." },
      { question: "How long is the investor visa valid?", answer: "Standard investor visas are valid for 2-3 years. Golden Visas are valid for 10 years and renewable." },
      { question: "Can I sponsor my family on an investor visa?", answer: "Yes, investor visa holders can sponsor spouse, children, and in some cases, parents for residence visas." }
    ],
    
    metaTitle: "UAE Investor Visa | Golden Visa Dubai | Business Owner Residence",
    metaDescription: "Get your UAE investor visa for business owners. 2-year and 10-year Golden Visa options available. Complete investor residency service. Free consultation.",
    keywords: ["UAE investor visa", "Golden Visa Dubai", "business owner visa UAE", "investor residence visa"]
  },
  {
    id: "partner-visa",
    parentSlug: "visa",
    slug: "partner-visa",
    icon: Users,
    title: "Partner Visa",
    tagline: "Residency for Business Partners",
    description: "Visa for business partners and stakeholders in UAE companies.",
    longDescription: "The Partner Visa allows individuals who hold shares or partnership in a UAE company to obtain residence. Whether you're a silent partner, active stakeholder, or have equity in multiple companies, we ensure your residency aligns with your business interests.",
    heroImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=600&fit=crop",
    
    benefits: [
      "Legal residency as business partner",
      "Multiple company partnerships allowed",
      "Sponsor family members",
      "Bank account opening",
      "Full business participation rights",
      "2-3 year validity",
      "Renewable indefinitely",
      "Professional credibility"
    ],
    
    requiredDocuments: [
      "Valid passport",
      "Partnership agreement / MOA",
      "Trade license (all companies)",
      "Share certificates",
      "NOC from other partners",
      "Passport photographs",
      "Bank statements"
    ],
    
    processSteps: [
      { step: 1, title: "Partnership Verification", description: "Verify shareholding in UAE company", timeline: "1-2 Days" },
      { step: 2, title: "Entry Permit", description: "Apply for partner entry permit", timeline: "3-5 Days" },
      { step: 3, title: "Medical Fitness", description: "Complete required medical tests", timeline: "1-2 Days" },
      { step: 4, title: "Emirates ID", description: "Biometric registration", timeline: "1-2 Days" },
      { step: 5, title: "Visa Stamping", description: "Final visa stamping", timeline: "2-3 Days" }
    ],
    
    timeline: "10-14 working days",
    
    deliverables: [
      "Partner residence visa",
      "Emirates ID",
      "Updated company documents",
      "Partner verification letter"
    ],
    
    priceTiers: [
      {
        name: "Standard",
        price: "AED 4,000",
        description: "Basic partner visa",
        features: ["Visa processing", "Medical coordination", "Emirates ID", "Document verification"]
      },
      {
        name: "Multi-Company",
        price: "AED 6,500",
        description: "Partners in multiple companies",
        features: ["All standard features", "Multiple company processing", "Priority handling", "Dedicated support"],
        popular: true
      }
    ],
    
    startingPrice: "AED 4,000",
    
    faqs: [
      { question: "What's the difference between partner and investor visa?", answer: "Both are for company owners. Investor visa is typically for majority shareholders, while partner visa can be for any shareholder regardless of percentage." },
      { question: "Can I be a partner in multiple companies?", answer: "Yes, you can hold partnership/shares in multiple UAE companies and maintain your residence under one of them." }
    ],
    
    metaTitle: "UAE Partner Visa | Business Partner Residence Visa Dubai",
    metaDescription: "Get partner visa for UAE company shareholders. Residence visa for business partners and stakeholders. Expert processing. Free consultation.",
    keywords: ["UAE partner visa", "shareholder visa Dubai", "business partner residence"]
  },
  {
    id: "domestic-visa",
    parentSlug: "visa",
    slug: "domestic-worker-visa",
    icon: Home,
    title: "Domestic Worker Visa",
    tagline: "Legal Employment for Household Staff",
    description: "Visa for housemaids, drivers, and domestic staff in UAE.",
    longDescription: "Hire domestic helpers legally in the UAE with our comprehensive Domestic Worker Visa service. We handle visas for housemaids, nannies, cooks, drivers, and other household staff, ensuring full compliance with UAE labor laws and Tadbeer regulations.",
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=600&fit=crop",
    
    benefits: [
      "Legal household employment",
      "Tadbeer compliance",
      "Health insurance included",
      "Clear employment contract",
      "Worker protection rights",
      "2-year renewable visa",
      "Multiple nationality options",
      "Government-standard wages"
    ],
    
    requiredDocuments: [
      "Sponsor's passport and visa",
      "Sponsor's Emirates ID",
      "Salary certificate (min AED 6,000)",
      "Tenancy contract",
      "Worker's passport",
      "Worker's photographs",
      "Medical fitness (worker)",
      "Employment contract"
    ],
    
    processSteps: [
      { step: 1, title: "Tadbeer Registration", description: "Register with Tadbeer center", timeline: "1-2 Days" },
      { step: 2, title: "Quota Approval", description: "Get approval for domestic worker", timeline: "2-3 Days" },
      { step: 3, title: "Entry Permit", description: "Apply for worker's entry permit", timeline: "3-5 Days" },
      { step: 4, title: "Worker Arrival", description: "Worker enters UAE", timeline: "As per travel" },
      { step: 5, title: "Medical & ID", description: "Complete medical and Emirates ID", timeline: "3-5 Days" },
      { step: 6, title: "Visa Stamping", description: "Final visa and work permit", timeline: "3-5 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "Domestic worker visa",
      "Emirates ID",
      "Work permit",
      "Standardized contract",
      "Insurance card"
    ],
    
    priceTiers: [
      {
        name: "Standard",
        price: "AED 3,500",
        description: "Basic domestic visa",
        features: ["Visa processing", "Tadbeer registration", "Medical coordination", "Contract preparation"]
      },
      {
        name: "Premium",
        price: "AED 5,500",
        description: "Full-service package",
        features: ["All standard features", "Airport pickup", "Orientation session", "6-month follow-up"],
        popular: true
      }
    ],
    
    startingPrice: "AED 3,500",
    
    faqs: [
      { question: "What salary is required to hire a domestic worker?", answer: "Sponsors typically need a minimum household income of AED 6,000/month. Some nationalities may have different requirements." },
      { question: "What is Tadbeer?", answer: "Tadbeer is the UAE government's system for managing domestic workers, ensuring legal employment, fair wages, and worker protection." },
      { question: "Can I hire multiple domestic workers?", answer: "Yes, subject to your income level and accommodation size. Each worker needs a separate visa and contract." }
    ],
    
    metaTitle: "Domestic Worker Visa UAE | Maid Visa Dubai | Housemaid Residence",
    metaDescription: "Hire domestic workers legally in UAE. Maid, driver, nanny visas with Tadbeer compliance. Complete visa service. Free consultation.",
    keywords: ["domestic worker visa UAE", "maid visa Dubai", "housemaid visa", "driver visa UAE"]
  },
  {
    id: "visa-renewal",
    parentSlug: "visa",
    slug: "visa-renewal",
    icon: RefreshCw,
    title: "Visa Renewal",
    tagline: "Extend Your UAE Stay Seamlessly",
    description: "Extend your existing UAE residence visa before expiry.",
    longDescription: "Don't let your UAE residence expire. Our Visa Renewal service ensures continuity of your residency with minimal hassle. We handle renewals for employment, investor, family, and all other visa types, including medical tests and Emirates ID updates.",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=600&fit=crop",
    
    benefits: [
      "Uninterrupted UAE residency",
      "Updated Emirates ID",
      "Fresh medical clearance",
      "Bank/service continuity",
      "No need to leave UAE",
      "Same visa privileges retained",
      "Employment continuity",
      "Family visas renewed together"
    ],
    
    requiredDocuments: [
      "Current passport with existing visa",
      "Current Emirates ID",
      "Passport photographs",
      "Updated employment contract (for work visa)",
      "Updated tenancy contract",
      "Health insurance (valid)",
      "Company documents (if applicable)"
    ],
    
    processSteps: [
      { step: 1, title: "Application Review", description: "Check eligibility and document status", timeline: "Same Day" },
      { step: 2, title: "Medical Test", description: "Complete renewal medical examination", timeline: "1-2 Days" },
      { step: 3, title: "Submission", description: "Submit renewal application", timeline: "1 Day" },
      { step: 4, title: "Processing", description: "Immigration processing", timeline: "3-5 Days" },
      { step: 5, title: "New Visa Stamp", description: "Receive renewed visa", timeline: "1-2 Days" }
    ],
    
    timeline: "5-7 working days",
    
    deliverables: [
      "Renewed residence visa",
      "Updated Emirates ID",
      "Medical certificate",
      "Updated labor card (if applicable)"
    ],
    
    priceTiers: [
      {
        name: "Standard Renewal",
        price: "AED 2,000",
        description: "Basic renewal service",
        features: ["Application processing", "Medical booking", "Document submission", "Email updates"]
      },
      {
        name: "Express Renewal",
        price: "AED 3,500",
        description: "Fast-track renewal",
        features: ["Priority processing", "Same-day medical", "Emirates ID express", "WhatsApp support"],
        popular: true
      }
    ],
    
    startingPrice: "AED 2,000",
    
    faqs: [
      { question: "When should I start the renewal process?", answer: "Start 30 days before visa expiry. You can renew up to 6 months early in some cases. Late renewal may incur fines." },
      { question: "What if my visa has already expired?", answer: "You have a 30-day grace period after expiry. After that, daily fines apply. Contact us immediately for overstay solutions." },
      { question: "Do I need a new medical test for renewal?", answer: "Yes, a medical fitness test is required for most visa renewals. Results are valid for the visa period." }
    ],
    
    metaTitle: "UAE Visa Renewal | Residence Visa Extension Dubai | Fast Processing",
    metaDescription: "Renew your UAE residence visa hassle-free. Employment, family, investor visa renewals. Fast 5-7 day processing. Avoid fines. Apply now.",
    keywords: ["UAE visa renewal", "residence visa extension", "visa renewal Dubai", "extend UAE visa"]
  },
  {
    id: "visa-cancellation",
    parentSlug: "visa",
    slug: "visa-cancellation",
    icon: XCircle,
    title: "Visa Cancellation",
    tagline: "Proper Exit Procedures for UAE",
    description: "Proper visa cancellation and exit procedures from UAE.",
    longDescription: "Whether you're leaving UAE permanently, changing employers, or transitioning visa types, proper visa cancellation is essential. Our service ensures clean cancellation records, avoiding future immigration issues and enabling smooth future UAE entries.",
    heroImage: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&h=600&fit=crop",
    
    benefits: [
      "Clean immigration record",
      "No future entry issues",
      "Proper documentation",
      "Final settlement guidance",
      "Bank account closure assistance",
      "End-of-service calculation",
      "Grace period management",
      "Exit permit processing"
    ],
    
    requiredDocuments: [
      "Original passport",
      "Current Emirates ID",
      "Signed resignation/termination letter",
      "Final settlement letter",
      "NOC from employer",
      "Return of company assets letter"
    ],
    
    processSteps: [
      { step: 1, title: "Cancellation Request", description: "Submit cancellation request to immigration", timeline: "1 Day" },
      { step: 2, title: "Labor Approval", description: "Get labor department clearance", timeline: "1-2 Days" },
      { step: 3, title: "Cancellation Stamp", description: "Visa cancellation stamped on passport", timeline: "1 Day" },
      { step: 4, title: "Grace Period", description: "30-day grace period begins", timeline: "30 Days" }
    ],
    
    timeline: "1-3 working days",
    
    deliverables: [
      "Visa cancellation stamp",
      "Cancellation certificate",
      "Labor clearance",
      "Exit permit (if required)"
    ],
    
    priceTiers: [
      {
        name: "Standard",
        price: "AED 500",
        description: "Basic cancellation",
        features: ["Cancellation processing", "Immigration submission", "Basic documentation"]
      },
      {
        name: "Complete Exit",
        price: "AED 1,500",
        description: "Full exit package",
        features: ["Cancellation", "Bank closure help", "Final settlement check", "Exit coordination"],
        popular: true
      }
    ],
    
    startingPrice: "AED 500",
    
    faqs: [
      { question: "How long is the grace period after cancellation?", answer: "You get 30 days to either leave UAE, change visa status, or find a new sponsor. This can be extended in certain circumstances." },
      { question: "Can I cancel my own visa?", answer: "In most cases, your employer/sponsor must initiate the cancellation. You can request it but cannot do it independently." },
      { question: "Will cancellation affect future UAE entry?", answer: "Proper cancellation ensures clean records. Absconding or improper exits can result in bans. We ensure everything is done correctly." }
    ],
    
    metaTitle: "UAE Visa Cancellation | Cancel Residence Visa Dubai | Exit Services",
    metaDescription: "Professional UAE visa cancellation service. Clean exit procedures, proper documentation, no future issues. Fast 1-3 day processing.",
    keywords: ["UAE visa cancellation", "cancel residence visa", "exit visa Dubai", "visa cancellation service"]
  },
  {
    id: "status-change",
    parentSlug: "visa",
    slug: "status-change",
    icon: ArrowRightLeft,
    title: "Status Change",
    tagline: "Switch Visa Types Inside UAE",
    description: "Change visa status inside or outside UAE without leaving.",
    longDescription: "Need to change from tourist to work visa? Or from employment to investor? Our Status Change service allows you to transition between visa types without leaving the UAE in most cases, saving time and money on travel.",
    heroImage: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=600&fit=crop",
    
    benefits: [
      "No need to leave UAE (most cases)",
      "Seamless transition between visa types",
      "Saves travel costs",
      "Maintains residency continuity",
      "Quick processing",
      "All visa types supported",
      "Family status change together",
      "Bank accounts maintained"
    ],
    
    requiredDocuments: [
      "Current passport with valid visa",
      "Emirates ID (if applicable)",
      "New sponsor documents",
      "Employment offer (for work visa)",
      "Company documents (for investor visa)",
      "Relationship proof (for family visa)"
    ],
    
    processSteps: [
      { step: 1, title: "Status Review", description: "Assess current visa and target visa type", timeline: "Same Day" },
      { step: 2, title: "Current Visa Process", description: "Cancel or convert current visa status", timeline: "1-2 Days" },
      { step: 3, title: "New Status Application", description: "Apply for new visa type", timeline: "2-3 Days" },
      { step: 4, title: "Complete New Visa", description: "Medical, ID, and stamping for new visa", timeline: "3-5 Days" }
    ],
    
    timeline: "3-5 working days",
    
    deliverables: [
      "New visa stamp",
      "Updated Emirates ID",
      "Status change certificate",
      "New visa documents"
    ],
    
    priceTiers: [
      {
        name: "Basic Change",
        price: "AED 1,500",
        description: "Simple status change",
        features: ["Status assessment", "Application processing", "Basic support"]
      },
      {
        name: "Complete Change",
        price: "AED 3,000",
        description: "Full transition service",
        features: ["All basic features", "Document coordination", "Medical booking", "Priority processing"],
        popular: true
      }
    ],
    
    startingPrice: "AED 1,500",
    
    faqs: [
      { question: "Can I change from tourist to employment visa inside UAE?", answer: "Yes, in most cases you can change status inside UAE without an exit. Some nationalities may need to do a border run." },
      { question: "How long does status change take?", answer: "Inside-country status change typically takes 3-5 working days. Border exit and re-entry adds 1-2 days." },
      { question: "Will I lose my Emirates ID?", answer: "Your old Emirates ID becomes invalid, but you'll receive a new one with your new visa. The process is seamless." }
    ],
    
    metaTitle: "UAE Visa Status Change | Change Visa Type Inside UAE | No Exit Required",
    metaDescription: "Change your UAE visa status without leaving. Tourist to work, employment to investor conversions. Fast 3-5 day processing. Free consultation.",
    keywords: ["UAE status change", "change visa type Dubai", "visa conversion UAE", "tourist to work visa"]
  }
];

// ============================================
// BUSINESS SETUP SUB-SERVICES DATA
// ============================================
export const businessSubServices: SubServiceData[] = [
  {
    id: "mainland",
    parentSlug: "business-setup",
    slug: "mainland-company",
    icon: Building,
    title: "Mainland Company Formation",
    tagline: "Full Access to the UAE Market",
    description: "Establish your business in Dubai/UAE mainland with full market access and trading rights.",
    longDescription: "Mainland company formation gives you unrestricted access to the entire UAE market. Unlike free zone companies, mainland businesses can trade directly with UAE consumers, bid for government contracts, and operate from any location. With 100% foreign ownership now available for most activities, mainland is the preferred choice for businesses targeting local customers.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop",
    
    benefits: [
      "100% foreign ownership available",
      "Trade anywhere in UAE",
      "Bid for government contracts",
      "No restrictions on business location",
      "Unlimited visa quota (based on office size)",
      "Direct customer dealings",
      "Full market access",
      "Professional credibility"
    ],
    
    requiredDocuments: [
      "Passport copies of shareholders",
      "Passport photographs",
      "Business plan",
      "UAE visa copy (if resident)",
      "NOC from sponsor (if employed)",
      "Bank reference letter",
      "CV of shareholders"
    ],
    
    processSteps: [
      { step: 1, title: "Consultation", description: "Determine best structure and activities", timeline: "Same Day" },
      { step: 2, title: "Trade Name", description: "Reserve your company name with DED", timeline: "1-2 Days" },
      { step: 3, title: "Initial Approval", description: "Get activity approval from DED", timeline: "2-3 Days" },
      { step: 4, title: "MOA Drafting", description: "Prepare Memorandum of Association", timeline: "1-2 Days" },
      { step: 5, title: "Office Arrangement", description: "Set up physical office or Ejari", timeline: "1-3 Days" },
      { step: 6, title: "License Issuance", description: "Receive your trade license", timeline: "2-3 Days" },
      { step: 7, title: "Visa Processing", description: "Process investor and staff visas", timeline: "7-14 Days" }
    ],
    
    timeline: "7-10 working days",
    
    deliverables: [
      "Trade license",
      "Memorandum of Association",
      "Share certificates",
      "Establishment card",
      "Immigration card",
      "Investor visa"
    ],
    
    priceTiers: [
      {
        name: "LLC Basic",
        price: "AED 15,000",
        description: "Standard mainland LLC",
        features: ["Trade license", "1 activity", "MOA", "Basic PRO support", "Trade name reservation"]
      },
      {
        name: "LLC Professional",
        price: "AED 25,000",
        description: "Complete mainland setup",
        features: ["Trade license", "3 activities", "MOA", "Investor visa", "Flexi-desk", "Bank assistance", "Full PRO"],
        popular: true
      },
      {
        name: "LLC Enterprise",
        price: "AED 50,000",
        description: "Premium mainland package",
        features: ["Unlimited activities", "Physical office", "5 visas", "Corporate bank", "1 year PRO", "Legal support"]
      }
    ],
    
    startingPrice: "AED 15,000",
    offerBadge: "100% Ownership",
    
    faqs: [
      { question: "Can foreigners own 100% of mainland company?", answer: "Yes! Since June 2021, most mainland activities allow 100% foreign ownership. Only strategic activities require local partnership." },
      { question: "What's the difference between LLC and Sole Establishment?", answer: "LLC allows multiple shareholders and is ideal for partnerships. Sole Establishment is for single owners and cannot have partners." },
      { question: "Do I need a physical office?", answer: "Yes, mainland companies require a physical office address for the license. We can arrange flexi-desks or full offices." },
      { question: "How many visas can I get?", answer: "Visa quota depends on office space. Typically 1 visa per 9 sqm. Flexi-desks usually allow 1-3 visas." }
    ],
    
    metaTitle: "Mainland Company Formation Dubai | LLC Setup UAE | 100% Foreign Ownership",
    metaDescription: "Start a mainland company in Dubai with 100% foreign ownership. Full UAE market access. Trade license, visas, PRO services included. Free consultation.",
    keywords: ["mainland company Dubai", "LLC formation UAE", "Dubai company setup", "mainland trade license"]
  },
  {
    id: "freezone",
    parentSlug: "business-setup",
    slug: "freezone-company",
    icon: Landmark,
    title: "Free Zone Company Formation",
    tagline: "100% Ownership with Tax Benefits",
    description: "100% ownership in any UAE free zone with tax advantages and simplified setup.",
    longDescription: "Free zones are special economic zones offering 100% foreign ownership, 0% corporate tax (for qualifying activities), and simplified business setup. With 45+ free zones across the UAE, each specializing in different industries, we help you choose the perfect zone for your business needs.",
    heroImage: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&h=600&fit=crop",
    
    benefits: [
      "100% foreign ownership guaranteed",
      "0% corporate tax (qualifying activities)",
      "0% personal income tax",
      "100% repatriation of profits",
      "No currency restrictions",
      "Quick and simple setup",
      "Flexible office solutions",
      "Industry-specific zones"
    ],
    
    requiredDocuments: [
      "Passport copies of shareholders",
      "Passport photographs",
      "Business plan",
      "CV/Resume of shareholders",
      "Bank reference (some zones)",
      "Parent company documents (for branches)"
    ],
    
    processSteps: [
      { step: 1, title: "Zone Selection", description: "Choose the best free zone for your activity", timeline: "Same Day" },
      { step: 2, title: "Trade Name", description: "Reserve company name in chosen zone", timeline: "1 Day" },
      { step: 3, title: "License Application", description: "Submit application and documents", timeline: "1-2 Days" },
      { step: 4, title: "Office/Desk Setup", description: "Choose office package", timeline: "Same Day" },
      { step: 5, title: "License Approval", description: "Receive trade license", timeline: "2-3 Days" },
      { step: 6, title: "Visa Processing", description: "Process owner and staff visas", timeline: "5-10 Days" }
    ],
    
    timeline: "5-7 working days",
    
    deliverables: [
      "Free zone license",
      "Certificate of incorporation",
      "Share certificates",
      "Office/desk facility",
      "Investor visa",
      "Immigration card"
    ],
    
    priceTiers: [
      {
        name: "Freelancer",
        price: "AED 8,000",
        description: "For individual professionals",
        features: ["Freelance permit", "1 visa", "Virtual office", "Basic support"]
      },
      {
        name: "Business",
        price: "AED 12,000",
        description: "For growing companies",
        features: ["Trade license", "3 visas", "Flexi-desk", "PRO support", "Bank assistance"],
        popular: true
      },
      {
        name: "Enterprise",
        price: "AED 25,000",
        description: "For established businesses",
        features: ["Premium license", "6+ visas", "Private office", "Dedicated PRO", "Full support"]
      }
    ],
    
    startingPrice: "AED 8,000",
    offerBadge: "0% Tax",
    
    faqs: [
      { question: "Which free zone is best for my business?", answer: "It depends on your activity. DMCC is great for trading, Dubai Internet City for tech, JAFZA for logistics. We help you choose the best fit." },
      { question: "Can free zone companies work in mainland?", answer: "Free zone companies can sell to mainland through distributors or by getting a dual license. Direct trading may require a local agent." },
      { question: "What is the difference between FZE and FZC?", answer: "FZE (Free Zone Establishment) has one shareholder. FZC (Free Zone Company) can have 2+ shareholders. Functionality is similar." },
      { question: "Is there minimum capital requirement?", answer: "Most free zones have no minimum capital. Some specific activities may require stated capital, which doesn't need to be deposited." }
    ],
    
    metaTitle: "Free Zone Company Formation UAE | Dubai Free Zone License | 0% Tax",
    metaDescription: "Setup your free zone company in UAE with 100% ownership and 0% tax. DMCC, DIFC, JAFZA and 45+ zones. Fast 5-day setup. Free consultation.",
    keywords: ["free zone company UAE", "DMCC license", "Dubai free zone", "free zone setup"]
  },
  {
    id: "trade-license",
    parentSlug: "business-setup",
    slug: "trade-license",
    icon: ScrollText,
    title: "Trade License Issuance",
    tagline: "Your Legal Business Permit",
    description: "Commercial, professional, or industrial licenses for UAE businesses.",
    longDescription: "A trade license is mandatory to conduct any business in the UAE. We handle the complete process for commercial, professional, and industrial licenses across all emirates and free zones, ensuring your business is fully legal and compliant from day one.",
    heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=600&fit=crop",
    
    benefits: [
      "Legal business operation",
      "Access to banking services",
      "Ability to hire staff",
      "Sponsor visas",
      "Rent commercial property",
      "Sign government contracts",
      "Build business credibility",
      "Multiple activity options"
    ],
    
    requiredDocuments: [
      "Trade name reservation",
      "Initial approval",
      "MOA (for partnerships)",
      "Office tenancy contract",
      "Shareholder passports",
      "NOC (if applicable)"
    ],
    
    processSteps: [
      { step: 1, title: "Activity Selection", description: "Choose business activities and license type", timeline: "Same Day" },
      { step: 2, title: "Name Reservation", description: "Reserve trade name", timeline: "1-2 Days" },
      { step: 3, title: "Initial Approval", description: "Get DED/Free Zone approval", timeline: "2-3 Days" },
      { step: 4, title: "Document Submission", description: "Submit all required documents", timeline: "1 Day" },
      { step: 5, title: "License Collection", description: "Receive trade license", timeline: "1-2 Days" }
    ],
    
    timeline: "3-5 working days",
    
    deliverables: [
      "Trade license",
      "Commercial registration",
      "Activity list",
      "License card"
    ],
    
    priceTiers: [
      {
        name: "Professional",
        price: "AED 8,000",
        description: "For service providers",
        features: ["Professional license", "Up to 3 activities", "Basic support"]
      },
      {
        name: "Commercial",
        price: "AED 12,000",
        description: "For trading companies",
        features: ["Commercial license", "Up to 5 activities", "PRO support"],
        popular: true
      },
      {
        name: "Industrial",
        price: "AED 20,000",
        description: "For manufacturing",
        features: ["Industrial license", "Unlimited activities", "Full compliance support"]
      }
    ],
    
    startingPrice: "AED 8,000",
    
    faqs: [
      { question: "What's the difference between license types?", answer: "Professional license is for services (consultants, doctors). Commercial is for trading goods. Industrial is for manufacturing." },
      { question: "How many activities can I add?", answer: "You can add multiple related activities. Adding unrelated activities may require separate licenses or approvals." },
      { question: "Can I add activities later?", answer: "Yes, you can add or remove activities at any time with a license amendment, subject to approval." }
    ],
    
    metaTitle: "Trade License UAE | Commercial License Dubai | Professional License",
    metaDescription: "Get your UAE trade license fast. Commercial, professional, industrial licenses. All emirates covered. Quick 3-5 day processing. Free consultation.",
    keywords: ["trade license UAE", "commercial license Dubai", "professional license", "business license UAE"]
  }
];

// ============================================
// EXTERNAL APPROVALS SUB-SERVICES DATA
// ============================================
export const externalApprovalsSubServices: SubServiceData[] = [
  {
    id: "khda",
    parentSlug: "external-approvals",
    slug: "khda",
    icon: GraduationCap,
    title: "KHDA Approvals",
    tagline: "Training Institutes & Educational Activities Licensing",
    description: "Complete KHDA approval services for training centers, tutoring services, and educational activities in Dubai.",
    longDescription: "The Knowledge and Human Development Authority (KHDA) regulates all private education and training activities in Dubai. Whether you're opening a training institute, tutoring center, or offering educational services, we handle the complete KHDA approval process from initial application to final licensing.",
    heroImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=600&fit=crop",
    
    benefits: [
      "Expert guidance on KHDA requirements",
      "Complete documentation preparation",
      "Curriculum review assistance",
      "Trainer qualification verification",
      "Facility compliance assessment",
      "Fast-track processing available",
      "Renewal support included",
      "Ongoing compliance monitoring"
    ],
    
    requiredDocuments: [
      "Trade license with education activity",
      "Company establishment card",
      "Trainer CVs and certificates",
      "Course curriculum outline",
      "Training facility details",
      "Equipment and resource list",
      "Health and safety certificates",
      "Insurance documents"
    ],
    
    processSteps: [
      { step: 1, title: "Initial Consultation", description: "Review your training activity and KHDA requirements", timeline: "Same Day" },
      { step: 2, title: "Document Preparation", description: "Prepare all required documentation and curriculum", timeline: "3-5 Days" },
      { step: 3, title: "Application Submission", description: "Submit application to KHDA portal", timeline: "1 Day" },
      { step: 4, title: "Facility Inspection", description: "KHDA inspection of training premises", timeline: "7-10 Days" },
      { step: 5, title: "Approval & Licensing", description: "Receive KHDA approval and permit", timeline: "3-5 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "KHDA training permit",
      "Approved trainer list",
      "Curriculum approval",
      "Compliance certificate",
      "Annual renewal reminder"
    ],
    
    priceTiers: [
      { name: "Single Activity", price: "AED 3,000", description: "One training category", features: ["Single activity approval", "Basic trainer review", "Document preparation", "Submission support"] },
      { name: "Multiple Activities", price: "AED 6,000", description: "Multiple training categories", features: ["Up to 5 activities", "Trainer certifications", "Facility preparation", "Inspection support"], popular: true },
      { name: "Institute Setup", price: "AED 12,000", description: "Complete institute licensing", features: ["Unlimited activities", "Full curriculum review", "Staff training", "Ongoing compliance"] }
    ],
    
    startingPrice: "AED 3,000",
    
    faqs: [
      { question: "What activities require KHDA approval?", answer: "Any training, tutoring, coaching, or educational service in Dubai requires KHDA approval. This includes language courses, professional training, test preparation, and skill development programs." },
      { question: "How long is the KHDA permit valid?", answer: "KHDA permits are typically valid for one year and must be renewed annually along with your trade license." },
      { question: "Can I operate online courses with KHDA approval?", answer: "Yes, KHDA now regulates online and hybrid learning. Specific requirements apply for virtual training delivery." }
    ],
    
    metaTitle: "KHDA Approval Dubai | Training Institute License | Educational Permit",
    metaDescription: "Get KHDA approval for your training institute in Dubai. Complete licensing for educational activities, tutoring, and professional training. Fast processing.",
    keywords: ["KHDA approval", "training institute license Dubai", "educational permit", "tutoring license UAE"]
  },
  {
    id: "civil-aviation",
    parentSlug: "external-approvals",
    slug: "civil-aviation",
    icon: Plane,
    title: "Dubai Civil Aviation Approvals",
    tagline: "Aviation Business Permits & Clearances",
    description: "Comprehensive approval services for aviation-related businesses and activities in Dubai.",
    longDescription: "Dubai Civil Aviation Authority (DCAA) regulates all aviation-related activities in Dubai. We handle approvals for aviation services, drone operations, airport-related businesses, and aviation training. Our expertise ensures compliance with strict aviation safety standards.",
    heroImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=600&fit=crop",
    
    benefits: [
      "Expert aviation regulatory knowledge",
      "Safety compliance guidance",
      "Drone operation permits",
      "Airport access clearances",
      "Aviation training approvals",
      "Maintenance organization certificates",
      "Ground handling permits",
      "Cargo operation licenses"
    ],
    
    requiredDocuments: [
      "Trade license with aviation activity",
      "Company profile and structure",
      "Key personnel qualifications",
      "Safety management documentation",
      "Operations manual",
      "Insurance certificates",
      "Financial capability proof",
      "Security clearances"
    ],
    
    processSteps: [
      { step: 1, title: "Requirement Assessment", description: "Identify specific aviation approval needed", timeline: "1-2 Days" },
      { step: 2, title: "Documentation Review", description: "Prepare safety and compliance documents", timeline: "5-7 Days" },
      { step: 3, title: "Application Submission", description: "Submit to DCAA with supporting documents", timeline: "1-2 Days" },
      { step: 4, title: "Technical Review", description: "DCAA technical and safety assessment", timeline: "14-21 Days" },
      { step: 5, title: "Approval Issuance", description: "Receive aviation permit/certificate", timeline: "3-5 Days" }
    ],
    
    timeline: "21-30 working days",
    
    deliverables: [
      "DCAA approval certificate",
      "Operations permit",
      "Safety compliance certificate",
      "Airport access credentials",
      "Regulatory compliance report"
    ],
    
    priceTiers: [
      { name: "Drone Permit", price: "AED 2,500", description: "Commercial drone operations", features: ["Drone registration", "Pilot certification", "Operational approval", "Airspace clearance"] },
      { name: "Business Approval", price: "AED 5,000", description: "Aviation business activities", features: ["Activity approval", "Safety assessment", "Compliance review", "Annual renewal support"], popular: true },
      { name: "Full Certification", price: "AED 15,000", description: "Comprehensive aviation certification", features: ["Complete certification", "Operations manual review", "Staff training", "Ongoing compliance"] }
    ],
    
    startingPrice: "AED 2,500",
    
    faqs: [
      { question: "Do I need DCAA approval for drone photography?", answer: "Yes, all commercial drone operations in Dubai require DCAA approval. This includes photography, videography, surveying, and inspection services." },
      { question: "How long does aviation approval take?", answer: "Aviation approvals typically take 21-30 days due to safety and security requirements. Complex certifications may take longer." },
      { question: "Can foreign companies get DCAA approval?", answer: "Yes, foreign companies can obtain DCAA approval, often through a local partnership or branch office in Dubai." }
    ],
    
    metaTitle: "Dubai Civil Aviation Approval | DCAA Permit | Drone License UAE",
    metaDescription: "Get Dubai Civil Aviation Authority approvals for aviation businesses, drone operations, and airport services. Expert handling of DCAA requirements.",
    keywords: ["DCAA approval", "Dubai aviation permit", "drone license UAE", "aviation business Dubai"]
  },
  {
    id: "municipality",
    parentSlug: "external-approvals",
    slug: "municipality",
    icon: Building,
    title: "Dubai Municipality Approvals",
    tagline: "Including Shisha Permit & Smoking Area NOC",
    description: "Complete Dubai Municipality approval services including health permits, shisha licenses, and establishment compliance.",
    longDescription: "Dubai Municipality oversees health, safety, and environmental compliance for businesses. We handle all municipality approvals including food establishment permits, shisha licenses, smoking area NOCs, fit-out approvals, and health inspections. Our expertise ensures your business meets all municipal requirements.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop",
    
    benefits: [
      "Food establishment permits",
      "Shisha cafe licensing",
      "Smoking area NOC",
      "Health card processing",
      "Fit-out approval assistance",
      "Signboard permits",
      "Environmental compliance",
      "Inspection preparation"
    ],
    
    requiredDocuments: [
      "Trade license copy",
      "Tenancy contract (Ejari)",
      "Floor plan / Layout drawing",
      "Kitchen equipment list (for F&B)",
      "Staff health cards",
      "Civil defense NOC",
      "Owner passport and EID",
      "Previous permits (if renewal)"
    ],
    
    processSteps: [
      { step: 1, title: "Requirement Analysis", description: "Identify all required municipality approvals", timeline: "Same Day" },
      { step: 2, title: "Document Preparation", description: "Prepare drawings, lists, and applications", timeline: "2-3 Days" },
      { step: 3, title: "Online Submission", description: "Submit through Dubai Municipality portal", timeline: "1 Day" },
      { step: 4, title: "Site Inspection", description: "Municipality inspection of premises", timeline: "3-7 Days" },
      { step: 5, title: "Permit Issuance", description: "Collect approved permits", timeline: "1-2 Days" }
    ],
    
    timeline: "7-14 working days",
    
    deliverables: [
      "Municipality food permit",
      "Shisha permit (if applicable)",
      "Smoking area NOC",
      "Health compliance certificate",
      "Signboard approval"
    ],
    
    priceTiers: [
      { name: "Basic Permit", price: "AED 2,000", description: "Single approval type", features: ["One permit type", "Document preparation", "Submission", "Basic follow-up"] },
      { name: "Restaurant Package", price: "AED 5,000", description: "F&B establishment complete", features: ["Food permit", "Health cards", "Signboard", "Inspection prep", "Shisha permit"], popular: true },
      { name: "Full Compliance", price: "AED 8,000", description: "All municipality requirements", features: ["All permits needed", "Civil defense coord.", "Fit-out approval", "Annual renewals"] }
    ],
    
    startingPrice: "AED 2,000",
    
    faqs: [
      { question: "How do I get a shisha permit in Dubai?", answer: "Shisha permits require municipality approval, adequate ventilation, designated smoking area, and compliance with health regulations. We handle the complete process including area planning." },
      { question: "Is a smoking area NOC separate from shisha permit?", answer: "Yes, smoking area NOC is separate and required if you want to allow smoking in your establishment. It has specific ventilation and space requirements." },
      { question: "Do I need municipality approval for a home business?", answer: "Home businesses may require municipality approval depending on the activity. Food preparation at home for commercial sale, for example, requires specific permits." }
    ],
    
    metaTitle: "Dubai Municipality Approval | Shisha Permit | Food License Dubai",
    metaDescription: "Get Dubai Municipality approvals fast. Food permits, shisha licenses, smoking area NOC, signboard approvals. Expert handling of all municipal requirements.",
    keywords: ["Dubai Municipality approval", "shisha permit Dubai", "food license UAE", "smoking area NOC", "municipality permit"]
  },
  {
    id: "dtcm",
    parentSlug: "external-approvals",
    slug: "dtcm",
    icon: Globe,
    title: "DTCM / DET Tourism Approvals",
    tagline: "Tourism & Hospitality Business Permits",
    description: "Complete tourism licensing from Dubai Tourism (DTCM/DET) for hotels, travel agencies, tour operators, and tourism activities.",
    longDescription: "Dubai Department of Economy and Tourism (DET, formerly DTCM) regulates all tourism and hospitality businesses in Dubai. We handle licensing for travel agencies, tour operators, hotels, holiday homes, desert safari operators, and all tourism-related activities.",
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=600&fit=crop",
    
    benefits: [
      "Travel agency licensing",
      "Tour operator permits",
      "Hotel classification",
      "Holiday home registration",
      "Tour guide permits",
      "Safari operation licenses",
      "Event tourism permits",
      "IATA accreditation support"
    ],
    
    requiredDocuments: [
      "Trade license with tourism activity",
      "Company establishment card",
      "Owner/manager qualifications",
      "Office premises documents",
      "Bank guarantee (for travel agents)",
      "Insurance certificate",
      "Staff credentials",
      "Business plan"
    ],
    
    processSteps: [
      { step: 1, title: "License Review", description: "Verify tourism activity on trade license", timeline: "Same Day" },
      { step: 2, title: "Documentation", description: "Prepare DET-specific requirements", timeline: "3-5 Days" },
      { step: 3, title: "Application Filing", description: "Submit to DET portal", timeline: "1 Day" },
      { step: 4, title: "Verification", description: "DET reviews and may inspect", timeline: "7-14 Days" },
      { step: 5, title: "Approval", description: "Receive tourism permit", timeline: "2-3 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "DET tourism permit",
      "Classification certificate",
      "Tour guide licenses",
      "Activity permits",
      "Compliance documentation"
    ],
    
    priceTiers: [
      { name: "Basic Tourism", price: "AED 3,500", description: "Single activity permit", features: ["One tourism activity", "Basic documentation", "Application submission", "Follow-up support"] },
      { name: "Travel Agency", price: "AED 8,000", description: "Complete agency setup", features: ["Full agency license", "Bank guarantee assist", "IATA guidance", "Staff registration"], popular: true },
      { name: "Hotel/Property", price: "AED 15,000", description: "Hospitality licensing", features: ["Classification process", "Full compliance", "Staff permits", "Ongoing support"] }
    ],
    
    startingPrice: "AED 3,500",
    
    faqs: [
      { question: "What's the difference between inbound and outbound travel license?", answer: "Inbound license allows bringing tourists to UAE, outbound allows sending UAE residents abroad. Many agencies get both, which requires a larger bank guarantee." },
      { question: "Do I need a tour guide license separately?", answer: "Yes, individual tour guides need DET permits in addition to the company's tour operator license. We handle both company and individual licensing." },
      { question: "How do I register a holiday home on Airbnb?", answer: "Holiday homes in Dubai require DET registration. We handle the complete process including safety compliance, listing approval, and permit issuance." }
    ],
    
    metaTitle: "DTCM Approval | Dubai Tourism License | Travel Agency Permit UAE",
    metaDescription: "Get Dubai Tourism (DET/DTCM) approvals for travel agencies, tour operators, hotels, and tourism activities. Expert licensing support.",
    keywords: ["DTCM approval", "Dubai tourism license", "travel agency permit", "tour operator license UAE", "DET registration"]
  },
  {
    id: "rta",
    parentSlug: "external-approvals",
    slug: "rta",
    icon: Car,
    title: "RTA Activity Approval & NOC",
    tagline: "Transport-Related Activity Approvals",
    description: "Complete RTA approval services for transport businesses, vehicle permits, and mobility-related activities in Dubai.",
    longDescription: "Dubai's Roads and Transport Authority (RTA) regulates all transport-related activities. We handle approvals for taxi operations, limousine services, delivery businesses, vehicle leasing, driving schools, and other mobility services. Our expertise ensures compliance with RTA's strict operational standards.",
    heroImage: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&h=600&fit=crop",
    
    benefits: [
      "Taxi and limousine permits",
      "Delivery service licenses",
      "Vehicle rental approvals",
      "Driving school licensing",
      "Freight transport permits",
      "School bus operations",
      "Valet parking permits",
      "Route planning approvals"
    ],
    
    requiredDocuments: [
      "Trade license with transport activity",
      "Vehicle registration documents",
      "Driver license copies",
      "Insurance certificates",
      "Vehicle inspection reports",
      "Garage/parking facility proof",
      "Operational plan",
      "Safety compliance documents"
    ],
    
    processSteps: [
      { step: 1, title: "Activity Assessment", description: "Identify RTA requirements for your activity", timeline: "Same Day" },
      { step: 2, title: "Vehicle Preparation", description: "Ensure vehicles meet RTA standards", timeline: "2-5 Days" },
      { step: 3, title: "Application Submission", description: "Submit to RTA with all documents", timeline: "1 Day" },
      { step: 4, title: "Inspection", description: "RTA vehicle and facility inspection", timeline: "3-7 Days" },
      { step: 5, title: "Permit Issuance", description: "Receive operational permits", timeline: "2-3 Days" }
    ],
    
    timeline: "7-14 working days",
    
    deliverables: [
      "RTA operational permit",
      "Vehicle stickers/permits",
      "Driver certifications",
      "Route approvals",
      "Compliance certificate"
    ],
    
    priceTiers: [
      { name: "Single Vehicle", price: "AED 1,500", description: "One vehicle permit", features: ["Single vehicle approval", "Inspection coordination", "Permit processing", "Basic support"] },
      { name: "Fleet Package", price: "AED 5,000", description: "Multiple vehicles (up to 10)", features: ["Fleet registration", "All inspections", "Driver processing", "Operational permits"], popular: true },
      { name: "Full Operation", price: "AED 12,000", description: "Complete transport setup", features: ["Unlimited vehicles", "Route planning", "Staff training", "Ongoing compliance"] }
    ],
    
    startingPrice: "AED 1,500",
    
    faqs: [
      { question: "Do I need RTA approval for delivery services?", answer: "Yes, commercial delivery services require RTA permits. This includes food delivery, courier services, and e-commerce logistics." },
      { question: "How do I get a limousine permit?", answer: "Limousine permits require specific vehicle specifications, driver training, and operational standards. We handle the complete approval process." },
      { question: "Can I operate ride-hailing without RTA?", answer: "No, all ride-hailing services must have RTA approval. However, you typically operate under an existing licensed platform rather than getting independent approval." }
    ],
    
    metaTitle: "RTA Approval Dubai | Transport Permit | Vehicle License UAE",
    metaDescription: "Get RTA approvals for transport businesses in Dubai. Taxi permits, delivery licenses, vehicle registration, and transport activity NOC. Fast processing.",
    keywords: ["RTA approval Dubai", "transport permit UAE", "taxi license", "delivery service permit", "RTA NOC"]
  },
  {
    id: "police-clearance",
    parentSlug: "external-approvals",
    slug: "police-clearance",
    icon: ShieldCheck,
    title: "Police Clearance Certificate",
    tagline: "Good Conduct Certificates for Individuals",
    description: "Fast police clearance certificate processing for employment, visa, and immigration purposes.",
    longDescription: "A Police Clearance Certificate (PCC) or Good Conduct Certificate confirms that an individual has no criminal record in the UAE. Required for various purposes including employment in sensitive sectors, visa applications, immigration to other countries, and professional licensing.",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=600&fit=crop",
    
    benefits: [
      "Fast 3-5 day processing",
      "Valid for all UAE emirates",
      "Accepted internationally",
      "Attestation support",
      "Translation available",
      "Document collection service",
      "Multiple copy requests",
      "Urgent processing available"
    ],
    
    requiredDocuments: [
      "Original passport",
      "Emirates ID",
      "Passport-size photograph",
      "Visa copy",
      "Purpose of certificate",
      "Authorization letter (if through agent)"
    ],
    
    processSteps: [
      { step: 1, title: "Document Collection", description: "Collect required documents", timeline: "Same Day" },
      { step: 2, title: "Application Submission", description: "Submit to Dubai Police/CID", timeline: "Same Day" },
      { step: 3, title: "Background Check", description: "Police verification process", timeline: "2-3 Days" },
      { step: 4, title: "Certificate Issuance", description: "Collect PCC", timeline: "1-2 Days" }
    ],
    
    timeline: "3-5 working days",
    
    deliverables: [
      "Police Clearance Certificate",
      "Attestation (if requested)",
      "Translation (if requested)",
      "Multiple copies available"
    ],
    
    priceTiers: [
      { name: "Standard", price: "AED 500", description: "Regular processing", features: ["PCC application", "Document handling", "Collection", "5-day processing"] },
      { name: "Express", price: "AED 1,000", description: "Fast-track processing", features: ["Priority processing", "2-3 day turnaround", "Door-to-door", "WhatsApp updates"], popular: true },
      { name: "Complete", price: "AED 1,500", description: "With attestation", features: ["Express processing", "MOFA attestation", "Translation", "Embassy support"] }
    ],
    
    startingPrice: "AED 500",
    
    faqs: [
      { question: "How long is the PCC valid?", answer: "Police Clearance Certificates are typically valid for 3-6 months, depending on the purpose and receiving country requirements." },
      { question: "Can I get PCC if I left UAE?", answer: "Yes, but the process is different. You can apply through UAE embassy in your country or authorize someone in UAE to apply on your behalf." },
      { question: "Do I need PCC for employment?", answer: "PCC is required for certain job roles especially in education, healthcare, government, and positions involving children or sensitive information." }
    ],
    
    metaTitle: "Police Clearance Certificate Dubai | Good Conduct Certificate UAE",
    metaDescription: "Get Police Clearance Certificate in Dubai fast. 3-5 day processing, attestation support, translation available. Apply for PCC online.",
    keywords: ["police clearance certificate Dubai", "good conduct certificate UAE", "PCC Dubai", "criminal record check"]
  },
  {
    id: "rera",
    parentSlug: "external-approvals",
    slug: "rera",
    icon: Home,
    title: "RERA Approvals",
    tagline: "Broker Card, Certificate & Exam Support",
    description: "Complete RERA registration for real estate professionals including broker cards, agency licensing, and exam preparation.",
    longDescription: "The Real Estate Regulatory Agency (RERA) under Dubai Land Department regulates all real estate activities in Dubai. We provide comprehensive support for real estate agent registration, broker card issuance, brokerage firm licensing, and RERA exam preparation.",
    heroImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop",
    
    benefits: [
      "RERA exam preparation",
      "Broker card application",
      "Agency registration",
      "License renewal support",
      "Compliance guidance",
      "Continuing education",
      "Branch registration",
      "Activity addition"
    ],
    
    requiredDocuments: [
      "Trade license with real estate activity",
      "Company establishment card",
      "Broker passport and EID",
      "Educational certificates",
      "RERA exam pass certificate",
      "Photograph",
      "Employment contract",
      "Bank guarantee (for agencies)"
    ],
    
    processSteps: [
      { step: 1, title: "Eligibility Check", description: "Verify requirements for RERA registration", timeline: "Same Day" },
      { step: 2, title: "Exam Preparation", description: "RERA exam coaching and scheduling", timeline: "3-7 Days" },
      { step: 3, title: "Exam Completion", description: "Take and pass RERA exam", timeline: "1 Day" },
      { step: 4, title: "Application Submission", description: "Submit broker card application", timeline: "1-2 Days" },
      { step: 5, title: "Card Issuance", description: "Receive RERA broker card", timeline: "5-7 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "RERA broker card",
      "Registration certificate",
      "Agency approval",
      "Trakheesi registration",
      "Compliance documentation"
    ],
    
    priceTiers: [
      { name: "Broker Card Only", price: "AED 4,000", description: "Individual registration", features: ["Exam preparation", "Application processing", "Card collection", "Basic support"] },
      { name: "Agent Package", price: "AED 6,000", description: "Complete agent setup", features: ["Exam coaching", "Broker card", "Trakheesi setup", "Training materials", "Renewal reminder"], popular: true },
      { name: "Agency Setup", price: "AED 15,000", description: "Full brokerage setup", features: ["Agency registration", "Multiple broker cards", "Bank guarantee assist", "Full compliance", "Ongoing support"] }
    ],
    
    startingPrice: "AED 4,000",
    
    faqs: [
      { question: "Is the RERA exam difficult?", answer: "The RERA exam covers UAE real estate laws, regulations, and ethics. With proper preparation, most candidates pass. We provide comprehensive coaching materials and practice tests." },
      { question: "How long is the broker card valid?", answer: "RERA broker cards are valid for one year and must be renewed annually. Continuing education may be required for renewal." },
      { question: "Can foreigners become real estate agents in Dubai?", answer: "Yes, foreigners can become licensed real estate agents in Dubai. They must pass the RERA exam and be sponsored by a licensed brokerage firm." }
    ],
    
    metaTitle: "RERA Registration Dubai | Broker Card | Real Estate License UAE",
    metaDescription: "Get RERA broker card and real estate license in Dubai. Exam preparation, application processing, agency registration. Complete RERA approval services.",
    keywords: ["RERA registration Dubai", "broker card UAE", "real estate license", "RERA exam", "real estate agent Dubai"]
  },
  {
    id: "customs",
    parentSlug: "external-approvals",
    slug: "customs",
    icon: FileCheck,
    title: "Dubai Customs Registration",
    tagline: "Customs Registration & Amendments",
    description: "Complete Dubai Customs registration, code activation, and amendment services for import/export businesses.",
    longDescription: "Dubai Customs registration is essential for any business involved in import, export, or re-export activities. We handle new registrations, customs code activation, activity amendments, and ongoing compliance. Our expertise ensures smooth customs operations for your trading business.",
    heroImage: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=600&fit=crop",
    
    benefits: [
      "Customs code activation",
      "Import/export authorization",
      "HS code classification",
      "Duty rate guidance",
      "Amendment processing",
      "Compliance monitoring",
      "Clearance support",
      "Broker coordination"
    ],
    
    requiredDocuments: [
      "Trade license with trading activity",
      "Company establishment card",
      "Owner passport and EID",
      "Tenancy contract",
      "Bank letter",
      "Import/export plan",
      "Product descriptions",
      "Previous customs records (if any)"
    ],
    
    processSteps: [
      { step: 1, title: "Business Review", description: "Assess trading activities and requirements", timeline: "Same Day" },
      { step: 2, title: "Documentation", description: "Prepare customs registration documents", timeline: "1-2 Days" },
      { step: 3, title: "Application", description: "Submit to Dubai Customs", timeline: "1 Day" },
      { step: 4, title: "Verification", description: "Customs review and activation", timeline: "2-3 Days" },
      { step: 5, title: "Code Issuance", description: "Receive customs code", timeline: "1 Day" }
    ],
    
    timeline: "5-7 working days",
    
    deliverables: [
      "Dubai Customs code",
      "Registration certificate",
      "HS code classification",
      "Clearance authorization",
      "User portal access"
    ],
    
    priceTiers: [
      { name: "New Registration", price: "AED 2,000", description: "First-time registration", features: ["Customs code", "Basic setup", "Portal access", "Email support"] },
      { name: "Trading Package", price: "AED 4,000", description: "Complete setup", features: ["Registration", "HS classification", "Duty guidance", "Broker introduction", "Ongoing support"], popular: true },
      { name: "Amendment", price: "AED 1,500", description: "Activity changes", features: ["Activity addition/removal", "Document updates", "Fast processing", "Compliance check"] }
    ],
    
    startingPrice: "AED 1,500",
    
    faqs: [
      { question: "Do I need customs registration for services?", answer: "Generally no. Customs registration is required for businesses importing or exporting physical goods. Service companies don't typically need customs registration." },
      { question: "How do I know the correct HS code?", answer: "HS codes classify products for customs purposes. We help identify the correct codes for your products, which determines applicable duties and regulations." },
      { question: "Can I import without a customs code?", answer: "No, you need an activated customs code to clear goods through Dubai Customs. We can expedite registration for urgent imports." }
    ],
    
    metaTitle: "Dubai Customs Registration | Import Export License | Customs Code UAE",
    metaDescription: "Get Dubai Customs registration and code activation. Import/export authorization, HS code classification, amendments. Fast customs setup services.",
    keywords: ["Dubai Customs registration", "customs code UAE", "import license Dubai", "export permit", "customs clearance"]
  },
  {
    id: "rasid",
    parentSlug: "external-approvals",
    slug: "rasid",
    icon: Car,
    title: "RASID Vehicle Registration",
    tagline: "Commercial Vehicle Registration Services",
    description: "Complete RASID registration for commercial vehicles including trucks, buses, and heavy equipment.",
    longDescription: "RASID (Rental and Sale of Industrial and Determination) is the system for registering commercial vehicles in Dubai. We handle registration of trucks, buses, heavy equipment, and commercial fleet vehicles, ensuring compliance with RTA and municipality requirements.",
    heroImage: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&h=600&fit=crop",
    
    benefits: [
      "Commercial vehicle registration",
      "Fleet management setup",
      "Route permit assistance",
      "Vehicle inspection coordination",
      "Transfer of ownership",
      "De-registration services",
      "Renewal processing",
      "Compliance monitoring"
    ],
    
    requiredDocuments: [
      "Trade license",
      "Vehicle purchase documents",
      "Insurance certificate",
      "Previous registration (if transfer)",
      "Owner passport and EID",
      "Company establishment card",
      "Vehicle inspection report",
      "Customs clearance (for imported vehicles)"
    ],
    
    processSteps: [
      { step: 1, title: "Document Review", description: "Verify vehicle and owner documents", timeline: "Same Day" },
      { step: 2, title: "Vehicle Inspection", description: "Coordinate RTA inspection", timeline: "1-2 Days" },
      { step: 3, title: "Application", description: "Submit RASID registration", timeline: "1 Day" },
      { step: 4, title: "Processing", description: "Authority review and approval", timeline: "1-2 Days" },
      { step: 5, title: "Registration", description: "Receive registration card", timeline: "Same Day" }
    ],
    
    timeline: "3-5 working days",
    
    deliverables: [
      "Vehicle registration card",
      "Number plates",
      "Route permits",
      "Insurance documentation",
      "Compliance certificate"
    ],
    
    priceTiers: [
      { name: "Single Vehicle", price: "AED 1,500", description: "One vehicle registration", features: ["Registration processing", "Inspection coordination", "Plate collection", "Basic support"] },
      { name: "Fleet Package", price: "AED 6,000", description: "Up to 5 vehicles", features: ["Multiple registrations", "Fleet management", "Route permits", "Priority processing"], popular: true },
      { name: "Enterprise", price: "AED 15,000", description: "Large fleet management", features: ["Unlimited vehicles", "Dedicated coordinator", "Ongoing compliance", "Renewal management"] }
    ],
    
    startingPrice: "AED 1,500",
    
    faqs: [
      { question: "What vehicles need RASID registration?", answer: "Commercial vehicles including trucks, buses, heavy equipment, and vehicles used for business purposes require RASID registration in Dubai." },
      { question: "Can I transfer a commercial vehicle to my company?", answer: "Yes, commercial vehicles can be transferred between companies. The process includes inspection, clearance, and re-registration." },
      { question: "How often do commercial vehicles need renewal?", answer: "Commercial vehicle registration is typically renewed annually. Inspection and insurance updates are required at renewal." }
    ],
    
    metaTitle: "RASID Vehicle Registration Dubai | Commercial Vehicle License UAE",
    metaDescription: "Register commercial vehicles in Dubai with RASID. Trucks, buses, heavy equipment registration. Fleet management and renewal services.",
    keywords: ["RASID registration Dubai", "commercial vehicle license", "truck registration UAE", "fleet registration Dubai"]
  },
  {
    id: "sira",
    parentSlug: "external-approvals",
    slug: "sira",
    icon: Shield,
    title: "SIRA Security Approval",
    tagline: "Security Industry Approval & Certification",
    description: "Complete SIRA approval services for security companies, personnel, and CCTV installation businesses.",
    longDescription: "The Security Industry Regulatory Agency (SIRA) regulates all security activities in Dubai including manned guarding, CCTV installation, alarm systems, and security consultancy. We handle company licensing, personnel certification, and ongoing compliance requirements.",
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    
    benefits: [
      "Security company licensing",
      "Guard certification",
      "CCTV installer permits",
      "Alarm company approval",
      "Security consultant license",
      "Training program approval",
      "Personnel vetting",
      "Compliance monitoring"
    ],
    
    requiredDocuments: [
      "Trade license with security activity",
      "Company establishment card",
      "Key personnel backgrounds",
      "Training certifications",
      "Insurance documents",
      "Equipment specifications",
      "Operational procedures",
      "Security clearances"
    ],
    
    processSteps: [
      { step: 1, title: "Eligibility Assessment", description: "Review security activity requirements", timeline: "1-2 Days" },
      { step: 2, title: "Personnel Vetting", description: "Background checks for key staff", timeline: "5-7 Days" },
      { step: 3, title: "Documentation", description: "Prepare SIRA application package", timeline: "2-3 Days" },
      { step: 4, title: "Application", description: "Submit to SIRA", timeline: "1 Day" },
      { step: 5, title: "Approval", description: "Receive SIRA certification", timeline: "5-7 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "SIRA company license",
      "Personnel certificates",
      "Activity permits",
      "Training approvals",
      "Compliance documentation"
    ],
    
    priceTiers: [
      { name: "Personnel Only", price: "AED 1,500", description: "Individual certification", features: ["Background check", "SIRA training", "Certificate issuance", "Basic support"] },
      { name: "Business Package", price: "AED 5,000", description: "Company + key personnel", features: ["Company registration", "3 personnel certs", "Activity approval", "Compliance guide"], popular: true },
      { name: "Full Security", price: "AED 12,000", description: "Complete setup", features: ["Full licensing", "All personnel", "Training program", "Ongoing compliance", "Audit support"] }
    ],
    
    startingPrice: "AED 1,500",
    
    faqs: [
      { question: "Do CCTV installers need SIRA approval?", answer: "Yes, companies installing CCTV, access control, or alarm systems in Dubai must have SIRA approval. Individual technicians also need SIRA certification." },
      { question: "What training is required for security guards?", answer: "Security guards must complete SIRA-approved training covering UAE laws, basic security procedures, first aid, and customer service. We coordinate training enrollments." },
      { question: "How long does SIRA personnel vetting take?", answer: "Personnel background checks typically take 5-7 working days. This includes police clearance and verification of previous employment." }
    ],
    
    metaTitle: "SIRA Approval Dubai | Security License | CCTV Installation Permit UAE",
    metaDescription: "Get SIRA security approval in Dubai. Security company licensing, guard certification, CCTV installer permits. Complete security industry compliance.",
    keywords: ["SIRA approval Dubai", "security license UAE", "CCTV permit Dubai", "security guard certification", "alarm company license"]
  },
  {
    id: "sports-council",
    parentSlug: "external-approvals",
    slug: "sports-council",
    icon: Trophy,
    title: "Dubai Sports Council Licensing",
    tagline: "Sports Facility & Activity Permits",
    description: "Complete Dubai Sports Council approval for gyms, sports academies, fitness centers, and sporting events.",
    longDescription: "Dubai Sports Council (DSC) regulates all sports and fitness activities in Dubai. We handle licensing for gyms, sports academies, personal trainers, fitness instructors, sports events, and recreational facilities. Our expertise ensures compliance with all DSC requirements.",
    heroImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=600&fit=crop",
    
    benefits: [
      "Gym and fitness center licensing",
      "Sports academy registration",
      "Trainer certification",
      "Event permits",
      "Facility approval",
      "Equipment compliance",
      "Program accreditation",
      "Renewal support"
    ],
    
    requiredDocuments: [
      "Trade license with sports activity",
      "Facility floor plans",
      "Equipment list and certifications",
      "Trainer qualifications",
      "Insurance certificates",
      "Safety compliance documents",
      "First aid provisions",
      "Emergency procedures"
    ],
    
    processSteps: [
      { step: 1, title: "Activity Review", description: "Identify DSC requirements", timeline: "Same Day" },
      { step: 2, title: "Facility Preparation", description: "Ensure compliance with standards", timeline: "3-5 Days" },
      { step: 3, title: "Documentation", description: "Prepare application package", timeline: "2-3 Days" },
      { step: 4, title: "Inspection", description: "DSC facility inspection", timeline: "5-7 Days" },
      { step: 5, title: "Licensing", description: "Receive DSC approval", timeline: "2-3 Days" }
    ],
    
    timeline: "14-21 working days",
    
    deliverables: [
      "DSC facility license",
      "Trainer registrations",
      "Activity permits",
      "Safety compliance certificate",
      "Event approvals"
    ],
    
    priceTiers: [
      { name: "Trainer Only", price: "AED 2,000", description: "Individual registration", features: ["Trainer certification", "DSC registration", "ID card", "Basic support"] },
      { name: "Fitness Center", price: "AED 6,000", description: "Gym/studio setup", features: ["Facility license", "Up to 5 trainers", "Equipment review", "Inspection prep"], popular: true },
      { name: "Sports Academy", price: "AED 15,000", description: "Complete academy", features: ["Full licensing", "Program approval", "All trainers", "Event permits", "Ongoing compliance"] }
    ],
    
    startingPrice: "AED 2,000",
    
    faqs: [
      { question: "Do personal trainers need DSC approval?", answer: "Yes, personal trainers and fitness instructors operating in Dubai must register with DSC and hold valid trainer certificates." },
      { question: "What's required for a gym license?", answer: "Gyms need DSC facility approval including safety equipment, qualified trainers, proper ventilation, first aid provisions, and insurance coverage." },
      { question: "Can I organize sports events without DSC permit?", answer: "No, all organized sports events in Dubai require DSC approval. This includes tournaments, races, and fitness competitions." }
    ],
    
    metaTitle: "Dubai Sports Council License | Gym Permit | Fitness Center Approval UAE",
    metaDescription: "Get Dubai Sports Council approval for gyms, sports academies, and fitness centers. Trainer certification and event permits. Complete DSC licensing.",
    keywords: ["Dubai Sports Council license", "gym permit Dubai", "fitness center approval", "sports academy UAE", "trainer certification Dubai"]
  },
  {
    id: "dmca",
    parentSlug: "external-approvals",
    slug: "dmca",
    icon: Anchor,
    title: "DMCA Approvals",
    tagline: "Dubai Maritime City Authority Permits",
    description: "Complete DMCA approval services for maritime businesses, yacht operations, and marine activities.",
    longDescription: "Dubai Maritime City Authority (DMCA) regulates all maritime activities in Dubai waters. We handle licensing for yacht charter, marine tourism, maritime services, port operations, and water sports businesses. Our expertise navigates the specialized requirements of the maritime industry.",
    heroImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=600&fit=crop",
    
    benefits: [
      "Yacht charter licensing",
      "Marine tourism permits",
      "Vessel registration",
      "Crew certification",
      "Port access clearance",
      "Water sports approval",
      "Maritime consultancy license",
      "Navigation permits"
    ],
    
    requiredDocuments: [
      "Trade license with maritime activity",
      "Vessel documentation",
      "Crew qualifications",
      "Safety certificates",
      "Insurance coverage",
      "Classification society certificate",
      "Port authority clearances",
      "Environmental compliance"
    ],
    
    processSteps: [
      { step: 1, title: "Activity Assessment", description: "Review maritime activity requirements", timeline: "1-2 Days" },
      { step: 2, title: "Vessel Documentation", description: "Prepare vessel and crew documents", timeline: "5-7 Days" },
      { step: 3, title: "Application Filing", description: "Submit to DMCA", timeline: "1-2 Days" },
      { step: 4, title: "Inspection", description: "Vessel and safety inspection", timeline: "7-14 Days" },
      { step: 5, title: "Permit Issuance", description: "Receive DMCA approval", timeline: "3-5 Days" }
    ],
    
    timeline: "21-30 working days",
    
    deliverables: [
      "DMCA operating license",
      "Vessel registration",
      "Crew certifications",
      "Port access permits",
      "Safety compliance certificate"
    ],
    
    priceTiers: [
      { name: "Water Sports", price: "AED 3,000", description: "Basic activities", features: ["Activity permit", "Equipment registration", "Basic safety cert", "Operator cards"] },
      { name: "Charter Business", price: "AED 8,000", description: "Yacht/boat charter", features: ["Charter license", "Vessel registration", "Crew certs", "Insurance guidance", "Route permits"], popular: true },
      { name: "Maritime Enterprise", price: "AED 20,000", description: "Full maritime operations", features: ["Complete licensing", "Multiple vessels", "Full crew", "Port operations", "Ongoing compliance"] }
    ],
    
    startingPrice: "AED 3,000",
    
    faqs: [
      { question: "Do I need DMCA for jet ski rentals?", answer: "Yes, all water sports and watercraft rental activities in Dubai waters require DMCA approval, including jet skis, kayaks, and paddleboards for commercial use." },
      { question: "What qualifications do yacht crew need?", answer: "Crew must have DMCA-recognized maritime certifications. Captains need appropriate licenses for vessel size. We help with crew qualification verification." },
      { question: "How long does vessel registration take?", answer: "New vessel registration takes 14-21 days including inspection. Transfer of existing registration is faster at 7-10 days." }
    ],
    
    metaTitle: "DMCA Approval Dubai | Maritime License | Yacht Charter Permit UAE",
    metaDescription: "Get DMCA maritime approvals in Dubai. Yacht charter licensing, vessel registration, marine tourism permits. Complete maritime business setup.",
    keywords: ["DMCA approval Dubai", "maritime license UAE", "yacht charter permit", "marine tourism Dubai", "vessel registration"]
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================
export function getSubServiceBySlug(parentSlug: string, subSlug: string): SubServiceData | undefined {
  const allSubServices = [...visaSubServices, ...businessSubServices, ...externalApprovalsSubServices];
  return allSubServices.find(sub => sub.parentSlug === parentSlug && sub.slug === subSlug);
}

export function getSubServicesByParent(parentSlug: string): SubServiceData[] {
  const allSubServices = [...visaSubServices, ...businessSubServices, ...externalApprovalsSubServices];
  return allSubServices.filter(sub => sub.parentSlug === parentSlug);
}

export function getAllSubServices(): SubServiceData[] {
  return [...visaSubServices, ...businessSubServices, ...externalApprovalsSubServices];
}
