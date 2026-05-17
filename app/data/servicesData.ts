/**
 * Services Data - Comprehensive service information
 * Centralized data for all service pages
 */

import { 
  Plane, Building2, FileText, Scale, Stamp, Languages, 
  Users, Code, Briefcase, Monitor, Smartphone, Settings,
  Cloud, Globe, ShieldCheck, Clock, CheckCircle, FileCheck,
  ClipboardCheck, LucideIcon
} from "lucide-react";

// ============================================
// TYPE DEFINITIONS
// ============================================
export interface SubService {
  id: string;
  title: string;
  description: string;
  price?: string;
  timeline?: string;
}

export interface PriceTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  timeline?: string;
}

export interface TeamLead {
  name: string;
  role: string;
  image: string;
  email: string;
  phone: string;
  specialization: string;
}

export interface ServiceData {
  id: string;
  slug: string;
  icon: LucideIcon;
  /** Serializable key for server→client (matches Lucide icon name) */
  iconKey: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  category: "mainland" | "freezone" | "offshore" | "general";
  
  // Core content
  benefits: string[];
  requiredDocuments: string[];
  processSteps: ProcessStep[];
  timeline: string;
  deliverables: string[];
  
  // Sub-services
  subServices: SubService[];
  
  // Pricing
  priceTiers: PriceTier[];
  startingPrice: string;
  offerBadge?: string;
  
  // FAQ
  faqs: FAQ[];
  
  // Team
  teamLead: TeamLead;
  
  // Target users
  targetUsers: string[];
  
  // SEO
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

// ============================================
// TEAM LEADS DATA
// ============================================
const teamLeads: Record<string, TeamLead> = {
  visa: {
    name: "Mrs. Shaikah",
    role: "Golden Visa Specialist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
    email: "goldenvisa@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Visa Services"
  },
  business: {
    name: "Mr. Rajitha Nadishan",
    role: "Business Development Consultant",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face",
    email: "bdc@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Business Setup"
  },
  pro: {
    name: "Mr. Abdul Hakeem",
    role: "Public Relations Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    email: "pro@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "PRO Services"
  },
  legal: {
    name: "Mr. Nishad Bukhari",
    role: "Licensing & Regulatory Compliance Specialist",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    email: "licensing@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Legal Services"
  },
  attestation: {
    name: "Mr. Abdul Hakeem",
    role: "Public Relations Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    email: "pro@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Attestation"
  },
  translation: {
    name: "Mr. Abdul Hakeem",
    role: "Public Relations Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    email: "pro@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Translation"
  },
  digital: {
    name: "Mr. Mohammed Fadhil M",
    role: "Web Design & Digital Solutions Specialist",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face",
    email: "digital@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "Digital Solutions"
  },
  approvals: {
    name: "Mr. Abdul Hakeem",
    role: "External Approvals Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    email: "approvals@alpivot-travels.com",
    phone: "+966550518532",
    specialization: "External Approvals"
  }
};

// ============================================
// SERVICES DATA
// ============================================
export const servicesData: ServiceData[] = [
  // ==========================================
  // 1. VISA SERVICES
  // ==========================================
  {
    id: "visa-services",
    slug: "visa",
    icon: Plane,
    iconKey: "Plane",
    title: "Visa Services",
    shortTitle: "Visa",
    tagline: "Complete UAE Visa Solutions for Individuals & Businesses",
    description: "Comprehensive visa processing services for employment, investor, family, and all other UAE visa categories. We handle the entire process from application to approval with guaranteed results.",
    heroImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Fast-track processing with priority handling",
      "100% approval rate guarantee",
      "Complete document preparation assistance",
      "Real-time status tracking",
      "Expert guidance throughout the process",
      "Competitive pricing with no hidden fees",
      "Multi-language support available",
      "Door-to-door document collection"
    ],
    
    requiredDocuments: [
      "Valid passport (minimum 6 months validity)",
      "Passport-size photographs (white background)",
      "Emirates ID (for renewals/status change)",
      "Employment contract (for work visas)",
      "Educational certificates (attested)",
      "Medical fitness certificate",
      "Proof of relationship (for family visas)",
      "Bank statements (for investor visas)"
    ],
    
    processSteps: [
      { step: 1, title: "Initial Consultation", description: "Free consultation to understand your visa requirements and eligibility", timeline: "Same Day" },
      { step: 2, title: "Document Collection", description: "We collect and verify all required documents", timeline: "1-2 Days" },
      { step: 3, title: "Application Submission", description: "Submit application to relevant authorities", timeline: "1 Day" },
      { step: 4, title: "Processing & Follow-up", description: "Track progress and handle any queries", timeline: "3-7 Days" },
      { step: 5, title: "Medical & Emirates ID", description: "Coordinate medical test and Emirates ID application", timeline: "2-3 Days" },
      { step: 6, title: "Visa Stamping", description: "Final visa stamping and delivery", timeline: "1-2 Days" }
    ],
    
    timeline: "5-14 working days (depending on visa type)",
    
    deliverables: [
      "Entry permit / Visa approval",
      "Medical fitness certificate",
      "Emirates ID application",
      "Visa stamping on passport",
      "Complete documentation folder"
    ],
    
    subServices: [
      { id: "employment-visa", title: "Employment Visa", description: "Work visa for employees sponsored by UAE companies", price: "From SAR 2,500", timeline: "7-10 days" },
      { id: "visit-visa", title: "Visit Visa", description: "Short and long-term tourist visas for UAE entry", price: "From SAR 500", timeline: "2-3 days" },
      { id: "family-visa", title: "Family Visa", description: "Residence visa for spouse, children, and parents", price: "From SAR 3,000", timeline: "10-14 days" },
      { id: "investor-visa", title: "Investor Visa", description: "Residence visa for business owners and investors", price: "From SAR 5,000", timeline: "14-21 days" },
      { id: "partner-visa", title: "Partner Visa", description: "Visa for business partners and stakeholders", price: "From SAR 4,000", timeline: "10-14 days" },
      { id: "domestic-visa", title: "Domestic Worker Visa", description: "Visa for housemaids, drivers, and domestic staff", price: "From SAR 3,500", timeline: "14-21 days" },
      { id: "visa-renewal", title: "Visa Renewal", description: "Extend your existing UAE residence visa", price: "From SAR 2,000", timeline: "5-7 days" },
      { id: "visa-cancellation", title: "Visa Cancellation", description: "Proper visa cancellation and exit procedures", price: "From SAR 500", timeline: "1-3 days" },
      { id: "status-change", title: "Status Change", description: "Change visa status inside or outside UAE", price: "From SAR 1,500", timeline: "3-5 days" }
    ],
    
    priceTiers: [
      {
        name: "Basic",
        price: "SAR 2,500",
        description: "Standard visa processing",
        features: ["Document preparation", "Application submission", "Basic follow-up", "Email support"]
      },
      {
        name: "Professional",
        price: "SAR 4,000",
        description: "Priority processing with extras",
        features: ["Everything in Basic", "Priority processing", "Medical coordination", "Emirates ID assistance", "WhatsApp support"],
        popular: true
      },
      {
        name: "Premium",
        price: "SAR 6,500",
        description: "VIP end-to-end service",
        features: ["Everything in Professional", "Door-to-door service", "Dedicated account manager", "Express processing", "24/7 support"]
      }
    ],
    
    startingPrice: "SAR 500",
    offerBadge: "20% Off Visit Visas",
    
    faqs: [
      { question: "How long does visa processing take?", answer: "Processing time varies by visa type. Visit visas take 2-3 days, employment visas 7-10 days, and family visas 10-14 days. We offer express processing for urgent cases." },
      { question: "What documents are required for a family visa?", answer: "You need a valid passport, sponsor's visa copy, Emirates ID, salary certificate (minimum SAR 4,000 for spouse), marriage certificate (attested), and tenancy contract." },
      { question: "Can I change my visa status inside UAE?", answer: "Yes, status change is possible for most visa types. You can change from visit to employment or investor visa without leaving the country." },
      { question: "What is the validity period of UAE visas?", answer: "Employment and family visas are typically valid for 2-3 years. Investor visas can be valid for 5-10 years. Visit visas range from 30-90 days." },
      { question: "Do you guarantee visa approval?", answer: "We have a 99% approval rate and guarantee to refund our service fee if the visa is rejected due to our error. However, final approval depends on immigration authorities." }
    ],
    
    teamLead: teamLeads.visa,
    targetUsers: ["Individuals", "Employees", "Employers", "Investors", "Families"],
    
    metaTitle: "UAE Visa Services | Employment, Family & Investor Visa Processing",
    metaDescription: "Professional UAE visa services including employment visa, family visa, investor visa, and Golden Visa. Fast processing, 99% approval rate. Get a free consultation today.",
    keywords: ["UAE visa", "Dubai visa", "employment visa UAE", "family visa Dubai", "investor visa", "Golden Visa UAE"]
  },

  // ==========================================
  // 2. BUSINESS SETUP SERVICES
  // ==========================================
  {
    id: "business-setup",
    slug: "business-setup",
    icon: Building2,
    iconKey: "Building2",
    title: "Business Setup Services",
    shortTitle: "Business Setup",
    tagline: "Launch Your Business in UAE with Expert Guidance",
    description: "End-to-end business formation services for mainland, free zone, and offshore companies. From trade license to complete setup, we handle everything so you can focus on growing your business.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop",
    category: "mainland",
    
    benefits: [
      "One-stop solution for all setup needs",
      "Access to 50+ free zones across UAE",
      "100% foreign ownership options",
      "No minimum capital requirements (most zones)",
      "Fast-track license approval",
      "Virtual office and flexi-desk options",
      "PRO services included",
      "Post-setup support and renewals"
    ],
    
    requiredDocuments: [
      "Passport copies of all shareholders",
      "Passport-size photographs",
      "Business plan / Activity description",
      "NOC from current sponsor (if applicable)",
      "Bank reference letter",
      "CV/Resume of shareholders",
      "Proof of address",
      "Parent company documents (for branches)"
    ],
    
    processSteps: [
      { step: 1, title: "Free Consultation", description: "Understand your business needs and recommend the best setup option", timeline: "Same Day" },
      { step: 2, title: "Trade Name Reservation", description: "Reserve your company name with DED or Free Zone", timeline: "1-2 Days" },
      { step: 3, title: "Initial Approval", description: "Obtain initial approval for your business activity", timeline: "2-3 Days" },
      { step: 4, title: "MOA Preparation", description: "Draft and notarize Memorandum of Association", timeline: "2-3 Days" },
      { step: 5, title: "Office Setup", description: "Arrange physical office, flexi-desk, or virtual office", timeline: "1-3 Days" },
      { step: 6, title: "License Issuance", description: "Submit documents and receive trade license", timeline: "3-5 Days" },
      { step: 7, title: "Visa Processing", description: "Process investor and employee visas", timeline: "7-14 Days" }
    ],
    
    timeline: "7-21 working days (depending on jurisdiction)",
    
    deliverables: [
      "Trade license",
      "Memorandum of Association",
      "Share certificates",
      "Establishment card",
      "Corporate bank account assistance",
      "Investor visa",
      "Immigration card"
    ],
    
    subServices: [
      { id: "mainland", title: "Mainland Company Formation", description: "Establish your business in Dubai/UAE mainland with full market access", price: "From SAR 15,000", timeline: "7-10 days" },
      { id: "freezone", title: "Free Zone Company Formation", description: "100% ownership in any UAE free zone", price: "From SAR 12,000", timeline: "5-7 days" },
      { id: "trade-license", title: "Trade License Issuance", description: "Commercial, professional, or industrial licenses", price: "From SAR 8,000", timeline: "3-5 days" },
      { id: "license-renewal", title: "License Renewal", description: "Annual license renewal with full compliance check", price: "From SAR 5,000", timeline: "2-3 days" },
      { id: "activity-selection", title: "Business Activity Selection", description: "Expert guidance on choosing the right activities", price: "From SAR 500", timeline: "Same day" },
      { id: "trade-name", title: "Trade Name Reservation", description: "Reserve your unique company name", price: "From SAR 800", timeline: "1-2 days" },
      { id: "initial-approval", title: "Initial Approval", description: "Get government approval for your business", price: "From SAR 1,500", timeline: "2-3 days" },
      { id: "moa-preparation", title: "MOA Preparation", description: "Draft and notarize company formation documents", price: "From SAR 2,000", timeline: "2-3 days" },
      { id: "office-setup", title: "Office / Flexi Desk Setup", description: "Physical or virtual office arrangements", price: "From SAR 6,000/year", timeline: "1-3 days" }
    ],
    
    priceTiers: [
      {
        name: "Starter",
        price: "SAR 12,000",
        description: "Perfect for freelancers and solopreneurs",
        features: ["Free zone license", "1 visa quota", "Flexi-desk", "Basic PRO support"]
      },
      {
        name: "Business",
        price: "SAR 25,000",
        description: "Ideal for small businesses",
        features: ["Mainland or Free Zone", "3 visa quota", "Physical office", "Full PRO support", "Bank account assistance"],
        popular: true
      },
      {
        name: "Enterprise",
        price: "SAR 50,000",
        description: "For established companies",
        features: ["Any jurisdiction", "Unlimited visas", "Premium office", "Dedicated PRO", "Corporate services", "Legal support"]
      }
    ],
    
    startingPrice: "SAR 12,000",
    offerBadge: "Free Consultation",
    
    faqs: [
      { question: "What's the difference between mainland and free zone?", answer: "Mainland allows you to trade directly in the UAE market and bid for government contracts. Free zones offer 100% foreign ownership, tax benefits, but may require a local agent for mainland trading." },
      { question: "Can foreigners own 100% of a mainland company?", answer: "Yes! Since 2021, UAE allows 100% foreign ownership for most mainland business activities. Some regulated activities may still require a local partner." },
      { question: "What is the minimum capital requirement?", answer: "Most free zones have no minimum capital requirement. Mainland companies may need to show capital depending on the activity. We advise based on your specific case." },
      { question: "How many visas can I get with my license?", answer: "Visa quota depends on your office space. Flexi-desks typically get 1-3 visas, while physical offices can get 1 visa per 9 sqm of space." },
      { question: "Can I open a bank account for my company?", answer: "Yes, we assist with corporate bank account opening. Most banks require a minimum deposit of SAR 10,000-50,000 and may need a physical office address." }
    ],
    
    teamLead: teamLeads.business,
    targetUsers: ["Startups", "Entrepreneurs", "SMEs", "Foreign Investors", "Corporations"],
    
    metaTitle: "UAE Business Setup | Company Formation in Dubai & Free Zones",
    metaDescription: "Start your business in UAE with our expert company formation services. Mainland, Free Zone & Offshore options. 100% foreign ownership available. Free consultation.",
    keywords: ["UAE business setup", "Dubai company formation", "free zone company", "trade license Dubai", "LLC formation UAE"]
  },

  // ==========================================
  // 3. PRO SERVICES
  // ==========================================
  {
    id: "pro-services",
    slug: "pro",
    icon: FileText,
    iconKey: "FileText",
    title: "PRO Services",
    shortTitle: "PRO",
    tagline: "Your Government Liaison Partner in UAE",
    description: "Professional PRO (Public Relations Officer) services to handle all your government documentation, approvals, and administrative tasks efficiently and hassle-free.",
    heroImage: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Dedicated PRO assigned to your company",
      "Fast-track government approvals",
      "Complete document handling",
      "Regular status updates",
      "Compliance monitoring",
      "Cost-effective annual contracts",
      "Experienced liaisons with all departments",
      "Reduced administrative burden"
    ],
    
    requiredDocuments: [
      "Company trade license copy",
      "Authorization letter",
      "Emirates ID of authorized signatory",
      "Passport copies as required",
      "Original documents for submission",
      "Power of attorney (if applicable)",
      "Previous approval documents",
      "Payment receipts"
    ],
    
    processSteps: [
      { step: 1, title: "Requirement Assessment", description: "Understand your PRO needs and create a service plan", timeline: "Same Day" },
      { step: 2, title: "Document Collection", description: "Collect all necessary documents from you", timeline: "1-2 Days" },
      { step: 3, title: "Submission", description: "Submit to relevant government departments", timeline: "Same Day" },
      { step: 4, title: "Follow-up", description: "Track progress and handle queries", timeline: "Ongoing" },
      { step: 5, title: "Approval & Delivery", description: "Collect approved documents and deliver", timeline: "As per process" }
    ],
    
    timeline: "Varies by service (same day to 2 weeks)",
    
    deliverables: [
      "Processed government documents",
      "Approval certificates",
      "Updated licenses and cards",
      "Regular status reports",
      "Compliance documentation"
    ],
    
    subServices: [
      { id: "immigration", title: "Immigration Services", description: "Visa processing, renewals, and cancellations", price: "From SAR 300/transaction", timeline: "1-7 days" },
      { id: "labor", title: "Labor Department Services", description: "Work permits, contracts, and labor disputes", price: "From SAR 250/transaction", timeline: "1-3 days" },
      { id: "emirates-id", title: "Emirates ID Processing", description: "New applications, renewals, and replacements", price: "From SAR 200", timeline: "3-7 days" },
      { id: "medical", title: "Medical Test Coordination", description: "Schedule and coordinate medical fitness tests", price: "From SAR 150", timeline: "1-2 days" },
      { id: "establishment-card", title: "Establishment Card Services", description: "New card issuance and renewals", price: "From SAR 500", timeline: "3-5 days" },
      { id: "trademark", title: "Trade Mark Registration", description: "Trademark registration and intellectual property protection", price: "From SAR 3,000", timeline: "10-15 days" },
      { id: "portal", title: "Government Portal Management", description: "Manage all government online portals", price: "From SAR 500/month", timeline: "Ongoing" },
      { id: "document-follow", title: "Document Submission & Follow-up", description: "End-to-end document processing", price: "From SAR 200/document", timeline: "Varies" }
    ],
    
    priceTiers: [
      {
        name: "Pay Per Service",
        price: "From SAR 200",
        description: "For occasional needs",
        features: ["Per-transaction pricing", "No commitment", "Standard processing", "Email support"]
      },
      {
        name: "Monthly Retainer",
        price: "SAR 2,500/month",
        description: "For regular PRO needs",
        features: ["Up to 10 transactions", "Priority processing", "Dedicated PRO", "WhatsApp support"],
        popular: true
      },
      {
        name: "Annual Contract",
        price: "SAR 25,000/year",
        description: "Best value for companies",
        features: ["Unlimited transactions", "Express processing", "Dedicated team", "24/7 support", "Compliance audit"]
      }
    ],
    
    startingPrice: "SAR 200",
    offerBadge: "First Month 50% Off",
    
    faqs: [
      { question: "What is PRO service?", answer: "PRO (Public Relations Officer) services handle all your government-related paperwork, from visa processing to license renewals, saving you time and ensuring compliance." },
      { question: "Do I need PRO services for my company?", answer: "If your company employs staff or requires regular government documentation, PRO services save significant time and ensure proper compliance with UAE regulations." },
      { question: "How often will I receive updates?", answer: "We provide updates at every stage. For monthly contracts, you receive weekly status reports. Annual contracts include a dedicated dashboard." },
      { question: "Can PRO services handle urgent requests?", answer: "Yes, we offer express processing for urgent cases. Priority handling is included in our monthly and annual contracts." },
      { question: "What areas do you cover?", answer: "We cover all Emirates including Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, and UAQ. We have PROs stationed at all major government departments." }
    ],
    
    teamLead: teamLeads.pro,
    targetUsers: ["Companies", "HR Departments", "Business Owners", "Startups", "SMEs"],
    
    metaTitle: "PRO Services UAE | Government Liaison & Document Processing",
    metaDescription: "Professional PRO services in Dubai & UAE. Immigration, labor, Emirates ID, and all government documentation handled efficiently. Monthly and annual contracts available.",
    keywords: ["PRO services Dubai", "government liaison UAE", "document clearing", "immigration services", "labor services UAE"]
  },

  // ==========================================
  // 4. LEGAL SERVICES
  // ==========================================
  {
    id: "legal-services",
    slug: "legal",
    icon: Scale,
    iconKey: "Scale",
    title: "Legal Services",
    shortTitle: "Legal",
    tagline: "Expert Legal Support for Your Business & Personal Needs",
    description: "Comprehensive legal services including consultation, documentation, agreements, and compliance advisory for businesses and individuals in the UAE.",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Experienced legal professionals",
      "Bilingual (Arabic & English) support",
      "Cost-effective solutions",
      "Quick turnaround time",
      "Confidential handling",
      "Court representation available",
      "Corporate and individual services",
      "Free initial consultation"
    ],
    
    requiredDocuments: [
      "Passport/Emirates ID copies",
      "Trade license (for business matters)",
      "Existing contracts/agreements",
      "Relevant correspondence",
      "Court documents (if applicable)",
      "Power of attorney",
      "Property documents (for real estate)",
      "Financial statements (if relevant)"
    ],
    
    processSteps: [
      { step: 1, title: "Initial Consultation", description: "Free consultation to understand your legal needs", timeline: "Same Day" },
      { step: 2, title: "Case Assessment", description: "Detailed analysis of your situation and options", timeline: "1-2 Days" },
      { step: 3, title: "Document Preparation", description: "Draft agreements, contracts, or legal documents", timeline: "3-5 Days" },
      { step: 4, title: "Review & Revision", description: "Client review and necessary amendments", timeline: "1-2 Days" },
      { step: 5, title: "Finalization", description: "Notarization, attestation, and delivery", timeline: "1-3 Days" }
    ],
    
    timeline: "3-10 working days (depending on service)",
    
    deliverables: [
      "Drafted legal documents",
      "Notarized agreements",
      "Legal opinion letters",
      "Court filings (if applicable)",
      "Compliance reports"
    ],
    
    subServices: [
      { id: "consultation", title: "Legal Consultation", description: "Expert legal advice on any matter", price: "SAR 500/hour", timeline: "Same day" },
      { id: "agreements", title: "Agreement Drafting", description: "Contracts, agreements, and legal documents", price: "From SAR 2,000", timeline: "3-5 days" },
      { id: "poa", title: "Power of Attorney", description: "General and special POA preparation", price: "From SAR 1,500", timeline: "2-3 days" },
      { id: "moa", title: "Memorandum of Association", description: "Company formation legal documents", price: "From SAR 2,500", timeline: "3-5 days" },
      { id: "notices", title: "Legal Notices", description: "Drafting and serving legal notices", price: "From SAR 1,000", timeline: "1-2 days" },
      { id: "court", title: "Court Documentation", description: "Preparation of court filings and documents", price: "From SAR 3,000", timeline: "5-7 days" },
      { id: "compliance", title: "Compliance Advisory", description: "Regulatory compliance guidance", price: "From SAR 5,000", timeline: "7-10 days" },
      { id: "corporate", title: "Corporate Legal Support", description: "Ongoing legal support for businesses", price: "From SAR 3,000/month", timeline: "Ongoing" }
    ],
    
    priceTiers: [
      {
        name: "Basic",
        price: "SAR 2,000",
        description: "For simple legal needs",
        features: ["Single document drafting", "Basic review", "Email support", "Standard delivery"]
      },
      {
        name: "Professional",
        price: "SAR 5,000",
        description: "For business legal needs",
        features: ["Multiple documents", "2 revision rounds", "Notarization included", "Priority support"],
        popular: true
      },
      {
        name: "Corporate",
        price: "SAR 10,000/month",
        description: "Ongoing legal partnership",
        features: ["Unlimited consultations", "All document types", "Court representation", "24/7 availability", "Compliance monitoring"]
      }
    ],
    
    startingPrice: "SAR 500",
    offerBadge: "Free Consultation",
    
    faqs: [
      { question: "Do you handle court cases?", answer: "Yes, we provide full court representation through our partner law firms. We handle civil, commercial, and labor cases in UAE courts." },
      { question: "Is the consultation confidential?", answer: "Absolutely. All consultations are protected by attorney-client privilege. Your information is kept strictly confidential." },
      { question: "Can you draft contracts in Arabic?", answer: "Yes, we provide bilingual services. All legal documents can be prepared in Arabic, English, or both languages as required by UAE courts." },
      { question: "How long does it take to draft an agreement?", answer: "Simple agreements take 3-5 days. Complex contracts or MOAs may take 7-10 days. Express service is available for urgent needs." },
      { question: "Do you offer ongoing legal support?", answer: "Yes, our Corporate package provides unlimited consultations and ongoing legal support for a monthly retainer fee." }
    ],
    
    teamLead: teamLeads.legal,
    targetUsers: ["Businesses", "Individuals", "Corporate Clients", "Startups", "Real Estate Investors"],
    
    metaTitle: "Legal Services UAE | Contracts, Agreements & Legal Consultation",
    metaDescription: "Professional legal services in Dubai & UAE. Contract drafting, legal consultation, court documentation, and corporate legal support. Free initial consultation.",
    keywords: ["legal services Dubai", "contract drafting UAE", "legal consultation", "POA Dubai", "corporate legal UAE"]
  },

  // ==========================================
  // 5. ATTESTATION SERVICES
  // ==========================================
  {
    id: "attestation-services",
    slug: "attestation",
    icon: Stamp,
    iconKey: "Stamp",
    title: "Attestation Services",
    shortTitle: "Attestation",
    tagline: "Authenticate Your Documents for Global Recognition",
    description: "Complete document attestation services including MOFA, embassy, and notary attestation. We handle educational, personal, and commercial documents for use in UAE and abroad.",
    heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Fast-track attestation services",
      "All embassy attestations handled",
      "Home country attestation assistance",
      "Document pickup and delivery",
      "Real-time tracking",
      "Competitive pricing",
      "Expert document verification",
      "Apostille services available"
    ],
    
    requiredDocuments: [
      "Original documents for attestation",
      "Passport copy",
      "Previous attestation stamps (if any)",
      "Authorization letter",
      "Emirates ID copy",
      "Company letter (for commercial docs)",
      "Translation (if required)",
      "Photographs (for some documents)"
    ],
    
    processSteps: [
      { step: 1, title: "Document Review", description: "Verify documents and determine attestation requirements", timeline: "Same Day" },
      { step: 2, title: "Notary Attestation", description: "UAE notary public attestation", timeline: "1-2 Days" },
      { step: 3, title: "MOFA Attestation", description: "Ministry of Foreign Affairs authentication", timeline: "1-2 Days" },
      { step: 4, title: "Embassy Attestation", description: "Attestation from relevant embassy/consulate", timeline: "3-7 Days" },
      { step: 5, title: "Final Verification", description: "Quality check and document delivery", timeline: "Same Day" }
    ],
    
    timeline: "3-14 working days (depending on country and document type)",
    
    deliverables: [
      "Fully attested original documents",
      "Verification stamps from all authorities",
      "Attestation tracking sheet",
      "Document copies for records"
    ],
    
    subServices: [
      { id: "educational", title: "Educational Certificate Attestation", description: "Degrees, diplomas, and academic transcripts", price: "From SAR 200", timeline: "5-7 days" },
      { id: "personal", title: "Personal Document Attestation", description: "Birth, marriage, and other personal documents", price: "From SAR 150", timeline: "3-5 days" },
      { id: "commercial", title: "Commercial Document Attestation", description: "Business documents, invoices, and certificates", price: "From SAR 300", timeline: "5-7 days" },
      { id: "mofa", title: "MOFA Attestation", description: "UAE Ministry of Foreign Affairs attestation", price: "From SAR 150", timeline: "1-2 days" },
      { id: "embassy", title: "Embassy Attestation", description: "Attestation from any embassy in UAE", price: "From SAR 500", timeline: "3-7 days" },
      { id: "notary", title: "Notary Attestation", description: "UAE notary public attestation", price: "From SAR 100", timeline: "Same day" },
      { id: "home-country", title: "Home Country Attestation", description: "Attestation from your home country", price: "From SAR 1,000", timeline: "7-14 days" }
    ],
    
    priceTiers: [
      {
        name: "Basic",
        price: "SAR 300",
        description: "Single document attestation",
        features: ["MOFA attestation", "Standard processing", "Email updates", "Self-collection"]
      },
      {
        name: "Complete",
        price: "SAR 800",
        description: "Full attestation chain",
        features: ["Notary + MOFA + Embassy", "Priority processing", "WhatsApp updates", "Free delivery"],
        popular: true
      },
      {
        name: "International",
        price: "SAR 1,500",
        description: "Including home country",
        features: ["Complete UAE chain", "Home country attestation", "Express processing", "Door-to-door service", "Document tracking"]
      }
    ],
    
    startingPrice: "SAR 100",
    offerBadge: "Same Day MOFA",
    
    faqs: [
      { question: "Which documents need attestation?", answer: "Educational certificates, personal documents (birth, marriage, death certificates), and commercial documents typically require attestation for use in UAE or abroad." },
      { question: "How long does full attestation take?", answer: "UAE-only attestation takes 3-5 days. Including embassy attestation takes 7-10 days. Home country attestation may add 1-2 weeks." },
      { question: "Do you handle attestation from my home country?", answer: "Yes, we coordinate home country attestation for most countries through our global network. We can get documents attested from India, Pakistan, Philippines, and many other countries." },
      { question: "Is there express service available?", answer: "Yes, we offer same-day MOFA attestation and 48-hour embassy attestation for urgent cases at an additional fee." },
      { question: "Can you translate documents before attestation?", answer: "Yes, we provide certified legal translation in Arabic and English. Translated documents can then be attested as required." }
    ],
    
    teamLead: teamLeads.attestation,
    targetUsers: ["Individuals", "Students", "Businesses", "Expats", "Immigrants"],
    
    metaTitle: "Document Attestation UAE | MOFA, Embassy & Certificate Attestation",
    metaDescription: "Professional document attestation services in UAE. Educational, personal, and commercial attestation. MOFA, embassy, and home country attestation. Same-day service available.",
    keywords: ["attestation services Dubai", "MOFA attestation", "embassy attestation UAE", "certificate attestation", "document legalization"]
  },

  // ==========================================
  // 6. TRANSLATION SERVICES
  // ==========================================
  {
    id: "translation-services",
    slug: "translation",
    icon: Languages,
    iconKey: "Languages",
    title: "Translation Services",
    shortTitle: "Translation",
    tagline: "Accurate Legal Translation You Can Trust",
    description: "Government-approved legal translation services for all your documents. Certified translations in Arabic, English, and other languages for official use in UAE courts and government departments.",
    heroImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Government-approved translators",
      "Certified legal translations",
      "Fast turnaround time",
      "100% accuracy guarantee",
      "Accepted by all UAE courts",
      "Multiple language pairs",
      "Competitive pricing",
      "Express service available"
    ],
    
    requiredDocuments: [
      "Original document or clear copy",
      "Passport/Emirates ID copy",
      "Purpose of translation",
      "Special terminology guide (if any)",
      "Company letterhead (for business docs)"
    ],
    
    processSteps: [
      { step: 1, title: "Document Submission", description: "Submit original or scanned documents", timeline: "Same Day" },
      { step: 2, title: "Quote & Confirmation", description: "Receive price quote and confirm order", timeline: "1-2 Hours" },
      { step: 3, title: "Translation", description: "Professional translation by certified translator", timeline: "1-3 Days" },
      { step: 4, title: "Quality Check", description: "Proofreading and quality assurance", timeline: "Same Day" },
      { step: 5, title: "Certification & Delivery", description: "Official stamp and delivery", timeline: "Same Day" }
    ],
    
    timeline: "Same day to 3 working days (depending on volume)",
    
    deliverables: [
      "Certified translated documents",
      "Official translator stamp",
      "Original documents returned",
      "Digital copies (if requested)"
    ],
    
    subServices: [
      { id: "legal-translation", title: "Legal Translation", description: "Arabic ↔ English certified legal translation", price: "From SAR 50/page", timeline: "Same day - 2 days" },
      { id: "certificate", title: "Certificate Translation", description: "Educational and personal certificates", price: "From SAR 75/page", timeline: "Same day" },
      { id: "business", title: "Business Document Translation", description: "Contracts, reports, and corporate documents", price: "From SAR 60/page", timeline: "1-2 days" },
      { id: "immigration", title: "Immigration Document Translation", description: "Visa, passport, and immigration papers", price: "From SAR 50/page", timeline: "Same day" }
    ],
    
    priceTiers: [
      {
        name: "Standard",
        price: "SAR 50/page",
        description: "Regular legal translation",
        features: ["Certified translation", "48-hour delivery", "Single language pair", "Email delivery"]
      },
      {
        name: "Express",
        price: "SAR 100/page",
        description: "Same-day translation",
        features: ["Same-day delivery", "Priority handling", "Physical & digital copies", "WhatsApp updates"],
        popular: true
      },
      {
        name: "Bulk",
        price: "SAR 40/page",
        description: "For large volumes (20+ pages)",
        features: ["Discounted rate", "Dedicated translator", "Quality assurance", "Project manager", "Volume discount"]
      }
    ],
    
    startingPrice: "SAR 50",
    offerBadge: "Same Day Service",
    
    faqs: [
      { question: "Are your translations accepted by UAE courts?", answer: "Yes, all our translations are done by Ministry of Justice approved legal translators and are accepted by all UAE courts, government departments, and embassies." },
      { question: "How is translation pricing calculated?", answer: "Pricing is per page (around 250-300 words). Minimum charge is one page. We provide exact quotes before starting work." },
      { question: "Do you translate to languages other than Arabic?", answer: "Yes, we offer translation services in multiple languages including Urdu, Hindi, French, German, Chinese, and more. Arabic-English is our specialty." },
      { question: "Can you translate handwritten documents?", answer: "Yes, we can translate handwritten documents as long as they are legible. Additional fees may apply for difficult-to-read documents." },
      { question: "Do you offer notarization with translation?", answer: "Yes, we can notarize translations for an additional fee. This is often required for court submissions and embassy attestation." }
    ],
    
    teamLead: teamLeads.translation,
    targetUsers: ["Individuals", "Businesses", "Legal Firms", "Government", "Students"],
    
    metaTitle: "Legal Translation UAE | Certified Arabic-English Translation Services",
    metaDescription: "Government-approved legal translation services in Dubai & UAE. Arabic-English certified translations for courts, immigration, and business. Same-day service available.",
    keywords: ["legal translation Dubai", "Arabic translation UAE", "certified translation", "document translation", "court translation"]
  },

  // ==========================================
  // 7. DIGITAL SOLUTIONS
  // ==========================================
  {
    id: "digital-solutions",
    slug: "digital",
    icon: Code,
    iconKey: "Code",
    title: "Digital Solutions",
    shortTitle: "Digital",
    tagline: "Transform Your Business with Modern Digital Technology",
    description: "Comprehensive digital solutions including website development, mobile apps, business software, and cloud hosting. We help businesses of all sizes establish their digital presence and streamline operations.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "Custom solutions tailored to your business",
      "Modern, responsive designs",
      "SEO-optimized development",
      "Ongoing maintenance & support",
      "Scalable architecture",
      "Fast loading speeds",
      "Mobile-first approach",
      "Secure and reliable hosting"
    ],
    
    requiredDocuments: [
      "Business requirements document",
      "Brand guidelines (if available)",
      "Content for website/app",
      "Logo and images",
      "Domain details",
      "Competitor references",
      "Feature wishlist"
    ],
    
    processSteps: [
      { step: 1, title: "Discovery Call", description: "Understand your business needs and goals", timeline: "1-2 Days" },
      { step: 2, title: "Proposal & Quote", description: "Detailed proposal with timeline and pricing", timeline: "2-3 Days" },
      { step: 3, title: "Design Phase", description: "Create wireframes and visual designs", timeline: "1-2 Weeks" },
      { step: 4, title: "Development", description: "Build your solution with regular updates", timeline: "2-6 Weeks" },
      { step: 5, title: "Testing & QA", description: "Thorough testing across devices", timeline: "1 Week" },
      { step: 6, title: "Launch & Support", description: "Go live and provide ongoing support", timeline: "Ongoing" }
    ],
    
    timeline: "2-8 weeks (depending on project scope)",
    
    deliverables: [
      "Fully functional website/app",
      "Source code ownership",
      "Admin dashboard access",
      "Documentation",
      "Training session",
      "30-day free support"
    ],
    
    subServices: [
      { id: "website", title: "Business Website Development", description: "Professional websites for businesses", price: "From SAR 5,000", timeline: "2-3 weeks" },
      { id: "corporate", title: "Corporate Websites", description: "Large-scale corporate web solutions", price: "From SAR 15,000", timeline: "4-6 weeks" },
      { id: "landing", title: "Landing Pages", description: "High-converting marketing pages", price: "From SAR 2,000", timeline: "1 week" },
      { id: "ecommerce", title: "E-commerce Websites", description: "Online stores with payment integration", price: "From SAR 10,000", timeline: "3-4 weeks" },
      { id: "pwa", title: "Progressive Web Apps (PWA)", description: "App-like web experiences", price: "From SAR 12,000", timeline: "4-6 weeks" },
      { id: "android", title: "Android App Development", description: "Native Android applications", price: "From SAR 20,000", timeline: "6-8 weeks" },
      { id: "ios", title: "iOS App Development", description: "Native iPhone & iPad apps", price: "From SAR 25,000", timeline: "6-8 weeks" },
      { id: "cross-platform", title: "Cross-Platform Apps", description: "Single codebase for all platforms", price: "From SAR 30,000", timeline: "6-8 weeks" },
      { id: "crm", title: "CRM / ERP Systems", description: "Custom business management software", price: "From SAR 25,000", timeline: "8-12 weeks" },
      { id: "hosting", title: "Cloud Hosting Setup", description: "Secure cloud hosting and deployment", price: "From SAR 500/month", timeline: "1-2 days" }
    ],
    
    priceTiers: [
      {
        name: "Starter",
        price: "SAR 5,000",
        description: "For small businesses",
        features: ["5-page website", "Responsive design", "Basic SEO", "Contact form", "1 year hosting"]
      },
      {
        name: "Professional",
        price: "SAR 15,000",
        description: "For growing businesses",
        features: ["15+ pages", "Custom design", "Advanced SEO", "CMS included", "E-commerce ready", "2 year hosting"],
        popular: true
      },
      {
        name: "Enterprise",
        price: "SAR 50,000+",
        description: "For large organizations",
        features: ["Unlimited pages", "Custom features", "API integrations", "Mobile app", "Dedicated support", "SLA guarantee"]
      }
    ],
    
    startingPrice: "SAR 2,000",
    offerBadge: "Free Hosting 1 Year",
    
    faqs: [
      { question: "How long does it take to build a website?", answer: "A basic business website takes 2-3 weeks. E-commerce sites take 3-4 weeks. Complex web applications can take 6-12 weeks depending on features." },
      { question: "Do you provide ongoing maintenance?", answer: "Yes, we offer maintenance packages starting from SAR 500/month. This includes updates, security patches, backups, and minor changes." },
      { question: "Will I own the source code?", answer: "Yes, upon full payment you receive complete ownership of all source code and designs. We provide handover documentation." },
      { question: "Can you redesign my existing website?", answer: "Absolutely! We offer website redesign services. We'll keep your existing content and migrate to a modern, faster design." },
      { question: "Do you build mobile apps?", answer: "Yes, we develop native Android and iOS apps, as well as cross-platform apps using React Native or Flutter for cost-effective solutions." }
    ],
    
    teamLead: teamLeads.digital,
    targetUsers: ["Startups", "SMEs", "Established Businesses", "E-commerce", "Service Providers"],
    
    metaTitle: "Digital Solutions UAE | Website Development & Mobile Apps Dubai",
    metaDescription: "Professional digital solutions in Dubai & UAE. Website development, mobile apps, e-commerce, and business software. Transform your business with modern technology.",
    keywords: ["website development Dubai", "mobile app development UAE", "digital solutions", "e-commerce website", "web design Dubai"]
  },

  // ==========================================
  // 9. EXTERNAL APPROVALS
  // ==========================================
  {
    id: "external-approvals",
    slug: "external-approvals",
    icon: ClipboardCheck,
    iconKey: "ClipboardCheck",
    title: "External Approvals",
    shortTitle: "External Approvals",
    tagline: "We Handle the Process While You Focus on Your Business",
    description: "Complete government approvals and NOC processing from all Dubai and UAE authorities. From business setup approvals to specialized permits, we navigate the bureaucracy so you don't have to.",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop",
    category: "general",
    
    benefits: [
      "One-stop solution for all government approvals",
      "Expert knowledge of each authority's requirements",
      "Fast-track processing with established relationships",
      "Complete documentation support",
      "Regular status updates and tracking",
      "Compliance-guaranteed submissions",
      "Reduced processing time",
      "No hidden fees or surprises"
    ],
    
    requiredDocuments: [
      "Valid trade license",
      "Company establishment card",
      "Passport copies of owners/managers",
      "Emirates ID copies",
      "Tenancy contract / Ejari",
      "Activity-specific documents",
      "NOC from relevant authorities",
      "Application forms (we assist)"
    ],
    
    processSteps: [
      { step: 1, title: "Requirement Analysis", description: "Understand your business activity and identify required approvals", timeline: "Same Day" },
      { step: 2, title: "Document Preparation", description: "Collect and prepare all required documentation", timeline: "1-3 Days" },
      { step: 3, title: "Application Submission", description: "Submit applications to relevant authorities", timeline: "1-2 Days" },
      { step: 4, title: "Follow-up & Coordination", description: "Regular follow-ups and coordination with authorities", timeline: "Varies" },
      { step: 5, title: "Inspection Coordination", description: "Schedule and coordinate any required inspections", timeline: "As Required" },
      { step: 6, title: "Approval Collection", description: "Collect and deliver all approved documents", timeline: "1-2 Days" }
    ],
    
    timeline: "7-30 working days (depending on authority and approval type)",
    
    deliverables: [
      "Approved permits and NOCs",
      "Compliance certificates",
      "Registration documents",
      "Inspection clearances",
      "Complete documentation folder"
    ],
    
    subServices: [
      { id: "khda", title: "KHDA Approvals", description: "Training institutes & educational activities licensing", price: "From SAR 3,000", timeline: "14-21 days" },
      { id: "civil-aviation", title: "Dubai Civil Aviation Approvals", description: "Aviation-related business permits and clearances", price: "From SAR 5,000", timeline: "21-30 days" },
      { id: "municipality", title: "Dubai Municipality Approvals", description: "Including Shisha Permit & Smoking Area NOC", price: "From SAR 2,000", timeline: "7-14 days" },
      { id: "dtcm", title: "DTCM / DET Tourism Approvals", description: "Tourism and hospitality business permits", price: "From SAR 3,500", timeline: "14-21 days" },
      { id: "rta", title: "RTA Activity Approval & NOC", description: "Transport-related activity approvals", price: "From SAR 2,500", timeline: "7-14 days" },
      { id: "police-clearance", title: "Police Clearance Certificate", description: "Good conduct certificates for individuals", price: "From SAR 500", timeline: "3-5 days" },
      { id: "rera", title: "RERA Approvals", description: "Broker Card, Certificate & Exam Support", price: "From SAR 4,000", timeline: "14-21 days" },
      { id: "customs", title: "Dubai Customs Registration", description: "Customs registration & amendments", price: "From SAR 2,000", timeline: "5-7 days" },
      { id: "rasid", title: "RASID Vehicle Registration", description: "Commercial vehicle registration services", price: "From SAR 1,500", timeline: "3-5 days" },
      { id: "sira", title: "SIRA Security Approval", description: "Security industry approval & certification", price: "From SAR 3,000", timeline: "14-21 days" },
      { id: "sports-council", title: "Dubai Sports Council Licensing", description: "Sports facility and activity permits", price: "From SAR 4,000", timeline: "14-21 days" },
      { id: "dmca", title: "DMCA Approvals", description: "Dubai Maritime City Authority permits", price: "From SAR 5,000", timeline: "21-30 days" }
    ],
    
    priceTiers: [
      {
        name: "Single Approval",
        price: "From SAR 1,500",
        description: "One authority approval",
        features: ["Single authority processing", "Document preparation", "Application submission", "Follow-up", "Email support"]
      },
      {
        name: "Business Package",
        price: "From SAR 5,000",
        description: "Multiple approvals bundle",
        features: ["Up to 3 authorities", "Priority processing", "Dedicated coordinator", "Inspection coordination", "WhatsApp support"],
        popular: true
      },
      {
        name: "Complete Setup",
        price: "From SAR 12,000",
        description: "All required approvals",
        features: ["Unlimited authorities", "VIP processing", "Dedicated manager", "All inspections handled", "24/7 support", "Compliance monitoring"]
      }
    ],
    
    startingPrice: "From SAR 500",
    offerBadge: "Free Consultation",
    
    faqs: [
      { question: "How long does each approval take?", answer: "Processing times vary by authority. Simple approvals like Police Clearance take 3-5 days, while complex ones like Civil Aviation or DMCA may take 21-30 days. We provide accurate timelines for each." },
      { question: "What documents do I need to provide?", answer: "Requirements vary by authority and approval type. Generally, you need trade license, establishment card, and activity-specific documents. We provide a complete checklist after initial consultation." },
      { question: "Can you handle multiple approvals simultaneously?", answer: "Yes! We specialize in coordinating multiple approvals in parallel, saving you significant time compared to sequential processing." },
      { question: "What if my application is rejected?", answer: "We review all documents before submission to minimize rejections. If an application is rejected, we identify the issue, rectify it, and resubmit at no additional service fee." },
      { question: "Do you handle inspections?", answer: "Yes, we coordinate all required site inspections, prepare your premises, accompany inspectors, and handle any follow-up requirements." }
    ],
    
    teamLead: teamLeads.approvals,
    targetUsers: ["New Businesses", "Restaurants & Cafes", "Training Institutes", "Tourism Companies", "Transport Businesses", "Security Firms", "Real Estate Agencies"],
    
    metaTitle: "External Approvals UAE | Government NOC & Permits Dubai",
    metaDescription: "Complete external approvals service in Dubai. KHDA, Municipality, RTA, RERA, SIRA, Customs & more. Fast processing, expert handling. Free consultation.",
    keywords: ["Dubai external approvals", "government permits UAE", "NOC Dubai", "KHDA approval", "municipality permit", "RERA registration", "business approvals Dubai"]
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================
export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find(service => service.slug === slug);
}

export function getServiceById(id: string): ServiceData | undefined {
  return servicesData.find(service => service.id === id);
}

export function getRelatedServices(currentSlug: string, limit: number = 4): ServiceData[] {
  return servicesData.filter(service => service.slug !== currentSlug).slice(0, limit);
}

export function getServiceCategories(): string[] {
  return [...new Set(servicesData.map(s => s.category))];
}
