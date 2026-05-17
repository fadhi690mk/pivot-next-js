/**
 * Extended CMS mock data for Management Hub
 * Aligned with public website structure
 */

export type ContentStatus = "published" | "draft" | "archived";

export const STATUS_BADGE: Record<ContentStatus, string> = {
  published: "bg-green-100 text-green-800",
  draft: "bg-yellow-100 text-yellow-800",
  archived: "bg-gray-100 text-gray-600",
};

// ============================================
// ROLES & PERMISSIONS
// ============================================
export interface HubRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  createdAt: string;
}

export const ALL_PERMISSIONS = [
  "leads.view", "leads.create", "leads.edit", "leads.delete", "leads.assign",
  "cms.blog.view", "cms.blog.create", "cms.blog.edit", "cms.blog.publish", "cms.blog.delete",
  "cms.services.view", "cms.services.edit", "cms.services.publish",
  "cms.formations.view", "cms.formations.edit", "cms.formations.publish",
  "cms.hero.edit", "cms.team.edit", "cms.clients.edit", "cms.testimonials.edit",
  "cms.news.edit", "cms.faq.edit",
  "config.calculator", "config.search", "config.roles",
  "invoices.view", "invoices.create", "invoices.edit", "invoices.delete",
  "audit.view",
  "settings.manage",
];

export const mockRoles: HubRole[] = [
  { id: "r1", name: "Admin", description: "Full access to all features", permissions: ALL_PERMISSIONS, userCount: 2, createdAt: "2025-01-01" },
  { id: "r2", name: "Sales Manager", description: "Lead management and pipeline access", permissions: ["leads.view", "leads.create", "leads.edit", "leads.assign", "cms.blog.view", "invoices.view", "invoices.create"], userCount: 3, createdAt: "2025-01-01" },
  { id: "r3", name: "Sales Rep", description: "View and manage assigned leads", permissions: ["leads.view", "leads.create", "leads.edit", "invoices.view"], userCount: 4, createdAt: "2025-01-15" },
  { id: "r4", name: "Content Editor", description: "Manage blog, news, and content", permissions: ["cms.blog.view", "cms.blog.create", "cms.blog.edit", "cms.blog.publish", "cms.news.edit", "cms.faq.edit"], userCount: 2, createdAt: "2025-02-01" },
  { id: "r5", name: "Viewer", description: "Read-only access to dashboard and leads", permissions: ["leads.view", "cms.blog.view", "cms.services.view", "audit.view"], userCount: 1, createdAt: "2025-03-01" },
];

// ============================================
// TEAM / STAFF
// ============================================
export interface HubTeamMember {
  id: string;
  name: string;
  role: string;
  department: "management" | "team";
  bio: string;
  image: string;
  email: string;
  phone: string;
  /** Hub login username; if empty, email is used */
  username?: string;
  /** When set, staff has completed login setup (invite accepted or password set) */
  hasHubAccess?: boolean;
  /** Last time an invite or reset was sent (ISO string); used for UI state */
  inviteSentAt?: string;
  specializations: string[];
  linkedServices: string[];
  status: ContentStatus;
  sortOrder: number;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  hubRole?: string;
  /** M2M role ids for API (UUIDs). */
  roleIds?: string[];
  /** Display list of role names (from API roles). */
  roles?: { id: string; name: string }[];
  /** Show this staff on the public team section. */
  showOnWebsite?: boolean;
  /** Sub-services where this staff is expert (parent_slug/sub_slug). Set on Sub-service, read-only here. */
  linkedSubservices?: string[];
  isActive: boolean;
}

export const mockTeamMembers: HubTeamMember[] = [
  { id: "tm1", name: "Mr. Junaid K.M.", role: "Chief Executive Officer (CEO)", department: "management", bio: "Leads with vision, integrity, and innovation.", image: "", email: "ceo@alpivot-travels.com", phone: "+971586323869", username: "ceo", hasHubAccess: true, specializations: ["Strategic Leadership", "Business Development"], linkedServices: [], status: "published", sortOrder: 1, metaTitle: "CEO - Mr. Junaid K.M.", metaDescription: "Meet our CEO", metaKeywords: "CEO, leadership", hubRole: "Admin", isActive: true },
  { id: "tm2", name: "Mr. Abdul Hakeem", role: "Public Relations Manager", department: "management", bio: "Expert in government liaison and public relations.", image: "", email: "pro@alpivot-travels.com", phone: "+971586323869", username: "pro", hasHubAccess: true, specializations: ["Government Liaison", "Public Relations"], linkedServices: ["pro", "attestation", "translation", "external-approvals"], status: "published", sortOrder: 2, metaTitle: "PR Manager - Mr. Abdul Hakeem", metaDescription: "Public Relations Manager", metaKeywords: "PR, government", hubRole: "Sales Manager", isActive: true },
  { id: "tm3", name: "Mr. Mohammed Shareef", role: "Business Advisor", department: "management", bio: "Strategic insight and practical guidance.", image: "", email: "advisor@alpivot-travels.com", phone: "+971586323869", hasHubAccess: true, specializations: ["Strategic Planning", "Compliance"], linkedServices: ["business-setup"], status: "published", sortOrder: 3, metaTitle: "Business Advisor", metaDescription: "Business advisor", metaKeywords: "advisor, strategy", hubRole: "Sales Manager", isActive: true },
  { id: "tm4", name: "Mr. Nishad Bukhari", role: "Licensing & Regulatory Compliance Specialist", department: "team", bio: "Specializes in licensing and regulatory compliance.", image: "", email: "licensing@alpivot-travels.com", phone: "+971586323869", hasHubAccess: true, specializations: ["Licensing", "Regulatory Compliance"], linkedServices: ["legal"], status: "published", sortOrder: 4, metaTitle: "Licensing Specialist", metaDescription: "Licensing specialist", metaKeywords: "licensing, compliance", hubRole: "Sales Rep", isActive: true },
  { id: "tm5", name: "Mr. Rajitha Nadishan", role: "Business Development Consultant", department: "team", bio: "Focused on growth and opportunity.", image: "", email: "bdc@alpivot-travels.com", phone: "+971586323869", inviteSentAt: "2026-02-10T12:00:00Z", specializations: ["Market Strategy", "Business Expansion"], linkedServices: ["business-setup"], status: "published", sortOrder: 5, metaTitle: "Business Development", metaDescription: "Business development consultant", metaKeywords: "business, development", hubRole: "Sales Rep", isActive: true },
  { id: "tm6", name: "Mrs. Shaikah", role: "Golden Visa Specialist", department: "team", bio: "Expert in Golden Visa services.", image: "", email: "goldenvisa@alpivot-travels.com", phone: "+971586323869", hasHubAccess: true, specializations: ["Golden Visa", "Investor Visas"], linkedServices: ["visa"], status: "published", sortOrder: 6, metaTitle: "Golden Visa Specialist", metaDescription: "Golden Visa specialist", metaKeywords: "golden visa, specialist", hubRole: "Sales Rep", isActive: true },
  { id: "tm7", name: "Mr. Mohammed Fadhil M", role: "Web Design & Digital Solutions Specialist", department: "team", bio: "Modern digital solutions.", image: "", email: "digital@alpivot-travels.com", phone: "+971586323869", hasHubAccess: true, specializations: ["Web Development", "PWA"], linkedServices: [], status: "published", sortOrder: 7, metaTitle: "Digital Specialist", metaDescription: "Digital solutions specialist", metaKeywords: "web, digital", hubRole: "Content Editor", isActive: true },
  { id: "tm8", name: "Mr. Rouf", role: "Social Media & Digital Marketing Strategist", department: "team", bio: "Crafts impactful marketing strategies.", image: "", email: "marketing@alpivot-travels.com", phone: "+971586323869", specializations: ["Digital Marketing", "Social Media"], linkedServices: [], status: "published", sortOrder: 8, metaTitle: "Marketing Strategist", metaDescription: "Marketing strategist", metaKeywords: "marketing, social media", hubRole: "Content Editor", isActive: false },
];

// ============================================
// HERO SLIDES
// ============================================
export interface HubHeroSlide {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  description: string;
  image: string;
  /** Backend path for og_image; set after upload so save can send image_path */
  imagePath?: string;
  keyServices: string[];
  stats: { value: string; label: string }[];
  status: ContentStatus;
  sortOrder: number;
}

export const mockHeroSlides: HubHeroSlide[] = [
  { id: "hs1", badge: "Complete Business Solutions", title: "We Handle the Process While You", highlight: "Focus on Your Business", subtitle: "", description: "From approvals to inspections, we take care of every step.", image: "", keyServices: ["New Business Setup Approvals", "Commercial & Signboard Approvals", "Office & Warehouse Fit-Out Approvals", "Food Establishment & Health NOC", "Drawing Submissions & Site Inspections"], stats: [{ value: "500+", label: "Projects Completed" }, { value: "98%", label: "Success Rate" }, { value: "24/7", label: "Support" }], status: "published", sortOrder: 1 },
  { id: "hs2", badge: "Government Approved", title: "Your Gateway to", highlight: "Business Success", subtitle: "in UAE", description: "One stop for all business solutions.", image: "", stats: [{ value: "500+", label: "Companies Formed" }, { value: "1000+", label: "Visas Processed" }, { value: "98%", label: "Success Rate" }], keyServices: [], status: "published", sortOrder: 2 },
  { id: "hs3", badge: "10-Year Residency", title: "Unlock Your", highlight: "Golden Visa", subtitle: "in UAE", description: "Secure long-term residency for you and your family.", image: "", stats: [{ value: "10yrs", label: "Visa Duration" }, { value: "100%", label: "Approval Rate" }, { value: "Family", label: "Sponsorship" }], keyServices: [], status: "published", sortOrder: 3 },
  { id: "hs4", badge: "100% Ownership", title: "Start Your", highlight: "Freezone Company", subtitle: "Today", description: "Enjoy 100% foreign ownership, zero taxes.", image: "", stats: [{ value: "50+", label: "Freezones" }, { value: "0%", label: "Corporate Tax" }, { value: "3 Days", label: "Fast Setup" }], keyServices: [], status: "published", sortOrder: 4 },
  { id: "hs5", badge: "Fast Processing", title: "Complete", highlight: "Visa Solutions", subtitle: "for Everyone", description: "Employment visas, investor visas, family visas, and Golden Visa.", image: "", stats: [{ value: "24hrs", label: "Express Visa" }, { value: "10yrs", label: "Golden Visa" }, { value: "100%", label: "Approval Rate" }], keyServices: [], status: "published", sortOrder: 5 },
  { id: "hs6", badge: "Expert Support", title: "PRO & Legal", highlight: "Services", subtitle: "You Can Trust", description: "From document attestation to government liaison.", image: "", stats: [{ value: "10+", label: "Years Experience" }, { value: "24/7", label: "Support" }, { value: "5★", label: "Google Rating" }], keyServices: [], status: "published", sortOrder: 6 },
];

// ============================================
// CLIENTS
// ============================================
export interface HubClient {
  id: string;
  title: string;
  logo: string;
  status: ContentStatus;
  sortOrder: number;
}

export const mockClients: HubClient[] = [
  { id: "cl1", title: "DAMAC Properties", logo: "", status: "published", sortOrder: 1 },
  { id: "cl2", title: "Emaar Properties", logo: "", status: "published", sortOrder: 2 },
  { id: "cl3", title: "Dubai Holdings", logo: "", status: "published", sortOrder: 3 },
  { id: "cl4", title: "Nakheel", logo: "", status: "published", sortOrder: 4 },
  { id: "cl5", title: "Majid Al Futtaim", logo: "", status: "published", sortOrder: 5 },
  { id: "cl6", title: "Al Futtaim Group", logo: "", status: "published", sortOrder: 6 },
  { id: "cl7", title: "Meraas", logo: "", status: "published", sortOrder: 7 },
  { id: "cl8", title: "Dubai Properties", logo: "", status: "published", sortOrder: 8 },
];

// ============================================
// TESTIMONIALS
// ============================================
export interface HubTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  status: ContentStatus;
  sortOrder: number;
}

export const mockTestimonials: HubTestimonial[] = [
  { id: "t1", name: "Ahmed Al Rashid", role: "CEO, Tech Startup", company: "Freezone Company", content: "Pivot Travels & Tourism made our company formation process incredibly smooth.", rating: 5, image: "", status: "published", sortOrder: 1 },
  { id: "t2", name: "Sarah Mitchell", role: "Founder, Consulting Firm", company: "Mainland Company", content: "Outstanding service! They guided us through every step.", rating: 5, image: "", status: "published", sortOrder: 2 },
  { id: "t3", name: "Mohammed Hassan", role: "Director, Trading Company", company: "Offshore Company", content: "Professional, efficient, and reliable. Helped us with offshore setup.", rating: 5, image: "", status: "published", sortOrder: 3 },
  { id: "t4", name: "Elena Rodriguez", role: "Managing Partner", company: "Legal Firm", content: "Their PRO services saved us countless hours.", rating: 5, image: "", status: "published", sortOrder: 4 },
];

// ============================================
// NEWS
// ============================================
export interface HubNewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  /** Service ID when category is chosen from services dropdown (same logic as blog). */
  categoryId?: string | null;
  image: string;
  source: string;
  status: ContentStatus;
  publishedAt?: string;
  updatedAt: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export const mockNews: HubNewsItem[] = [
  { id: "n1", title: "UAE Announces New Business-Friendly Regulations for 2024", slug: "uae-new-business-regulations-2024", excerpt: "The UAE government has unveiled a series of new regulations...", content: "<p>The UAE government has unveiled a series of new regulations aimed at fostering a more business-friendly environment.</p><p>These changes include simplified licensing procedures and reduced fees for startups.</p>", category: "Regulations", image: "", source: "Gulf News", status: "published", publishedAt: "2024-01-08", updatedAt: "2024-01-08", metaTitle: "UAE New Business Regulations 2024", metaDescription: "Latest UAE business regulations update", metaKeywords: "UAE, regulations, business" },
  { id: "n2", title: "Dubai Free Zone Council Introduces Unified License", slug: "dubai-free-zone-unified-license", excerpt: "The Dubai Free Zone Council announced a groundbreaking initiative...", content: "<p>A groundbreaking initiative to introduce a unified license across all Dubai free zones.</p>", category: "Free Zones", image: "", source: "Khaleej Times", status: "published", publishedAt: "2024-01-05", updatedAt: "2024-01-05", metaTitle: "Dubai Free Zone Unified License", metaDescription: "Dubai free zone unified license", metaKeywords: "Dubai, free zone, license" },
  { id: "n3", title: "Golden Visa Program Expands: More Categories Added", slug: "golden-visa-expansion-2024", excerpt: "The UAE has expanded its Golden Visa program to include...", content: "<p>The UAE has expanded its Golden Visa program to include additional professional categories.</p>", category: "Visa Updates", image: "", source: "The National", status: "published", publishedAt: "2023-12-20", updatedAt: "2023-12-20", metaTitle: "Golden Visa Expansion 2024", metaDescription: "Golden Visa expansion", metaKeywords: "Golden Visa, expansion" },
  { id: "n4", title: "Corporate Tax Update: New Guidelines Released", slug: "corporate-tax-update-2024", excerpt: "The Federal Tax Authority has released new guidelines...", content: "<p>New corporate tax guidelines have been released by the Federal Tax Authority.</p>", category: "Tax", image: "", source: "Arabian Business", status: "draft", updatedAt: "2026-02-05", metaTitle: "Corporate Tax Guidelines 2024", metaDescription: "Tax update", metaKeywords: "tax, corporate" },
];

// ============================================
// FAQS
// ============================================
export interface HubFaq {
  id: string;
  question: string;
  answer: string;
  category: "global" | string;
  status: ContentStatus;
  sortOrder: number;
}

export const FAQ_CATEGORIES = [
  { value: "global", label: "Global (Homepage)" },
  { value: "visa", label: "Visa Services" },
  { value: "business-setup", label: "Business Setup" },
  { value: "pro", label: "PRO Services" },
  { value: "legal", label: "Legal Services" },
  { value: "attestation", label: "Attestation" },
  { value: "translation", label: "Translation" },
  { value: "external-approvals", label: "External Approvals" },
];

export const mockFaqs: HubFaq[] = [
  { id: "f1", question: "How long does it take to set up a company in UAE?", answer: "Company formation typically takes 3-7 business days for Freezone and 7-14 for Mainland.", category: "global", status: "published", sortOrder: 1 },
  { id: "f2", question: "What are the costs involved in starting a business in UAE?", answer: "Costs vary depending on company type, location, and activities. Freezone starts from SAR 15,000.", category: "global", status: "published", sortOrder: 2 },
  { id: "f3", question: "Do I need to be physically present in UAE?", answer: "For most Freezone and Offshore companies, physical presence is not required.", category: "global", status: "published", sortOrder: 3 },
  { id: "f4", question: "What is the difference between Mainland and Freezone?", answer: "Mainland allows free trade within UAE; Freezone offers 100% ownership and tax benefits.", category: "global", status: "published", sortOrder: 4 },
  { id: "f5", question: "Can foreigners own 100% of a UAE company?", answer: "Yes! Recent changes allow 100% foreign ownership in both Freezone and most Mainland companies.", category: "global", status: "published", sortOrder: 5 },
  { id: "f6", question: "How long does visa processing take?", answer: "Processing time varies: Visit visas 2-3 days, employment visas 7-10 days, family visas 10-14 days.", category: "visa", status: "published", sortOrder: 1 },
  { id: "f7", question: "What's the difference between mainland and free zone?", answer: "Mainland allows direct UAE market trade. Free zones offer 100% foreign ownership and tax benefits.", category: "business-setup", status: "published", sortOrder: 1 },
  { id: "f8", question: "What are PRO services and why do I need them?", answer: "PRO services handle government-related documentation and administrative tasks on your behalf.", category: "pro", status: "published", sortOrder: 1 },
];

// ============================================
// SEARCH SUGGESTIONS
// ============================================
export interface HubSearchSuggestion {
  id: string;
  title: string;
  description: string;
  type: "page" | "service" | "subcategory" | "blog" | "team";
  href: string;
  keywords: string[];
  status: ContentStatus;
  sortOrder: number;
}

export const mockSearchSuggestions: HubSearchSuggestion[] = [
  { id: "ss1", title: "Business Setup", description: "Complete company formation solutions", type: "service", href: "/services/business-setup", keywords: ["business", "setup", "company", "formation"], status: "published", sortOrder: 1 },
  { id: "ss2", title: "Visa Services", description: "All types of UAE visas", type: "service", href: "/services/visa", keywords: ["visa", "employment", "golden"], status: "published", sortOrder: 2 },
  { id: "ss3", title: "Golden Visa", description: "10-year residency for investors", type: "subcategory", href: "/services/visa/golden", keywords: ["golden", "10 year", "investor"], status: "published", sortOrder: 3 },
  { id: "ss4", title: "Cost Calculator", description: "Calculate setup cost instantly", type: "page", href: "/calculator", keywords: ["calculator", "cost", "price"], status: "published", sortOrder: 4 },
  { id: "ss5", title: "Contact Us", description: "Get in touch with our experts", type: "page", href: "/contact", keywords: ["contact", "phone", "email"], status: "published", sortOrder: 5 },
];

// ============================================
// CALCULATOR CONFIGURATION
// ============================================
export interface CalcBusinessActivity {
  id: string;
  label: string;
  icon: string;
  status: ContentStatus;
  sortOrder: number;
}

export interface CalcJurisdiction {
  id: string;
  label: string;
  description: string;
  basePrice: number;
  status: ContentStatus;
}

export interface CalcAdditionalService {
  id: string;
  label: string;
  price: number;
  per: string;
  status: ContentStatus;
}

export const mockCalcActivities: CalcBusinessActivity[] = [
  { id: "trading", label: "General Trading", icon: "📦", status: "published", sortOrder: 1 },
  { id: "consulting", label: "Consulting", icon: "💼", status: "published", sortOrder: 2 },
  { id: "technology", label: "IT/Technology", icon: "💻", status: "published", sortOrder: 3 },
  { id: "ecommerce", label: "E-commerce", icon: "🛒", status: "published", sortOrder: 4 },
  { id: "manufacturing", label: "Manufacturing", icon: "🏭", status: "published", sortOrder: 5 },
  { id: "realestate", label: "Real Estate", icon: "🏢", status: "published", sortOrder: 6 },
  { id: "food", label: "Food & Beverage", icon: "🍽️", status: "published", sortOrder: 7 },
  { id: "health", label: "Healthcare", icon: "🏥", status: "published", sortOrder: 8 },
];

export const mockCalcJurisdictions: CalcJurisdiction[] = [
  { id: "mainland", label: "Mainland", description: "Trade freely across UAE", basePrice: 15000, status: "published" },
  { id: "freezone", label: "Freezone", description: "100% ownership & tax benefits", basePrice: 12000, status: "published" },
  { id: "offshore", label: "Offshore", description: "International operations", basePrice: 8000, status: "published" },
];

export const mockCalcServices: CalcAdditionalService[] = [
  { id: "visa", label: "Visa Processing", price: 3500, per: "per visa", status: "published" },
  { id: "pro", label: "PRO Services", price: 5000, per: "per year", status: "published" },
  { id: "bank", label: "Bank Account Opening", price: 2000, per: "one-time", status: "published" },
  { id: "office", label: "Virtual Office", price: 6000, per: "per year", status: "published" },
  { id: "accounting", label: "Accounting Setup", price: 4000, per: "per year", status: "published" },
];

// ============================================
// CMS SERVICES (Enhanced with Sub-Services)
// ============================================
export interface CmsProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  timeline: string;
}

export interface CmsPriceTier {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
}

export interface CmsFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HubSubService {
  id: string;
  title: string;
  slug: string;
  parentServiceId: string;
  status: ContentStatus;
  sortOrder?: number;
  tagline: string;
  description: string;
  longDescription: string;
  heroImage: string;
  startingPrice: string;
  timeline: string;
  // Sections
  eligibility: string[];
  benefits: string[];
  requiredDocuments: string[];
  processSteps: CmsProcessStep[];
  deliverables: string[];
  priceTiers: CmsPriceTier[];
  faqs: CmsFaqItem[];
  teamLeadId: string;
  // SEO
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface HubCmsService {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: ContentStatus;
  subServicesCount: number;
  sortOrder?: number;
  updatedAt: string;
  tagline: string;
  description: string;
  heroImage: string;
  /** Lucide icon name (e.g. Building2, Plane) for home/services cards */
  icon: string;
  startingPrice: string;
  timeline: string;
  teamLeadId: string;
  // Sections
  benefits: string[];
  requiredDocuments: string[];
  processSteps: CmsProcessStep[];
  priceTiers: CmsPriceTier[];
  faqs: CmsFaqItem[];
  relatedServiceIds: string[];
  // SEO
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

const defaultSubFields = {
  tagline: "", description: "", longDescription: "", heroImage: "", timeline: "",
  eligibility: [] as string[], benefits: [] as string[], requiredDocuments: [] as string[],
  processSteps: [] as CmsProcessStep[], deliverables: [] as string[],
  priceTiers: [] as CmsPriceTier[], faqs: [] as CmsFaqItem[], teamLeadId: "",
  metaTitle: "", metaDescription: "", metaKeywords: "",
};

export const mockSubServices: HubSubService[] = [
  { id: "ss-v1", title: "Employment Visa", slug: "employment-visa", parentServiceId: "s1", status: "published", startingPrice: "SAR 2,500", ...defaultSubFields, tagline: "Start Your Career Journey in the UAE", description: "Work visa for employees sponsored by UAE companies", benefits: ["Legal right to work in UAE", "Access to UAE banking", "Ability to sponsor family members"], requiredDocuments: ["Valid passport", "Passport-size photographs", "Employment contract", "Medical fitness certificate"], processSteps: [{ id: "ps1", step: 1, title: "Job Offer & Contract", description: "Receive and sign employment offer", timeline: "Varies" }, { id: "ps2", step: 2, title: "Entry Permit Application", description: "Employer applies for entry permit", timeline: "2-3 Days" }, { id: "ps3", step: 3, title: "Medical & Emirates ID", description: "Complete medical and biometrics", timeline: "1-2 Days" }, { id: "ps4", step: 4, title: "Visa Stamping", description: "Final visa stamp on passport", timeline: "2-3 Days" }], deliverables: ["Entry permit", "Medical fitness certificate", "Emirates ID", "Residence visa stamp"], priceTiers: [{ id: "pt1", name: "Standard", price: "SAR 2,500", description: "Basic processing", features: ["Entry permit", "Document guidance", "Visa stamping"], popular: false }, { id: "pt2", name: "Express", price: "SAR 4,000", description: "Fast-track processing", features: ["Priority processing", "Emirates ID expedited", "WhatsApp support"], popular: true }], faqs: [{ id: "fq1", question: "How long is an employment visa valid?", answer: "Typically 2-3 years, renewable upon expiry." }], eligibility: ["Valid job offer from UAE company", "Age between 18-65 years", "No criminal record"], teamLeadId: "tm6" },
  { id: "ss-v2", title: "Golden Visa", slug: "golden-visa", parentServiceId: "s1", status: "published", startingPrice: "SAR 5,000", ...defaultSubFields, tagline: "Secure 10-Year UAE Residency", teamLeadId: "tm6" },
  { id: "ss-v3", title: "Family Visa", slug: "family-visa", parentServiceId: "s1", status: "published", startingPrice: "SAR 3,000", ...defaultSubFields, tagline: "Bring Your Loved Ones to UAE", teamLeadId: "tm6" },
  { id: "ss-v4", title: "Visit Visa", slug: "visit-visa", parentServiceId: "s1", status: "published", startingPrice: "SAR 500", ...defaultSubFields, tagline: "Explore the Emirates with Ease", teamLeadId: "tm6" },
  { id: "ss-v5", title: "Investor Visa", slug: "investor-visa", parentServiceId: "s1", status: "published", startingPrice: "SAR 5,000", ...defaultSubFields, tagline: "Invest in Your Future in the UAE", teamLeadId: "tm6" },
  { id: "ss-b1", title: "Mainland Company Formation", slug: "mainland", parentServiceId: "s2", status: "published", startingPrice: "SAR 15,000", ...defaultSubFields, teamLeadId: "tm5" },
  { id: "ss-b2", title: "Freezone License", slug: "freezone", parentServiceId: "s2", status: "published", startingPrice: "SAR 12,000", ...defaultSubFields, teamLeadId: "tm5" },
  { id: "ss-b3", title: "Offshore Company", slug: "offshore", parentServiceId: "s2", status: "published", startingPrice: "SAR 8,000", ...defaultSubFields, teamLeadId: "tm5" },
  { id: "ss-p1", title: "License Renewal", slug: "license-renewal", parentServiceId: "s3", status: "published", startingPrice: "SAR 500", ...defaultSubFields, teamLeadId: "tm2" },
  { id: "ss-p2", title: "Trade Mark Registration", slug: "trademark", parentServiceId: "s3", status: "published", startingPrice: "SAR 3,000", ...defaultSubFields, teamLeadId: "tm2" },
  { id: "ss-p3", title: "Visa Processing (PRO)", slug: "visa-processing", parentServiceId: "s3", status: "published", startingPrice: "SAR 1,000", ...defaultSubFields, teamLeadId: "tm2" },
  { id: "ss-l1", title: "Contract Drafting", slug: "contracts", parentServiceId: "s4", status: "published", startingPrice: "SAR 2,000", ...defaultSubFields, teamLeadId: "tm4" },
  { id: "ss-l2", title: "Legal Consultation", slug: "consultation", parentServiceId: "s4", status: "published", startingPrice: "SAR 1,500", ...defaultSubFields, teamLeadId: "tm4" },
];

const defaultServiceSections = {
  tagline: "", description: "", timeline: "", icon: "",
  benefits: [] as string[], requiredDocuments: [] as string[],
  processSteps: [] as CmsProcessStep[], priceTiers: [] as CmsPriceTier[],
  faqs: [] as CmsFaqItem[], relatedServiceIds: [] as string[],
};

export const mockCmsServices: HubCmsService[] = [
  { id: "s1", title: "Visa Services", slug: "visa", category: "General", status: "published", subServicesCount: 9, updatedAt: "2026-02-01", startingPrice: "SAR 500", heroImage: "", teamLeadId: "tm6", metaTitle: "UAE Visa Services", metaDescription: "Professional UAE visa services", metaKeywords: "UAE visa, Dubai visa", ...defaultServiceSections, tagline: "Complete UAE Visa Solutions", benefits: ["Fast-track processing", "100% approval rate guarantee", "Complete document preparation"], requiredDocuments: ["Valid passport", "Passport-size photographs", "Emirates ID"], processSteps: [{ id: "sp1", step: 1, title: "Initial Consultation", description: "Understand your visa requirements", timeline: "Same Day" }, { id: "sp2", step: 2, title: "Document Collection", description: "Collect and verify documents", timeline: "1-2 Days" }, { id: "sp3", step: 3, title: "Application Submission", description: "Submit to authorities", timeline: "1 Day" }, { id: "sp4", step: 4, title: "Visa Stamping", description: "Final visa stamping", timeline: "1-2 Days" }], priceTiers: [{ id: "spt1", name: "Basic", price: "SAR 2,500", description: "Standard processing", features: ["Document preparation", "Application submission", "Email support"], popular: false }, { id: "spt2", name: "Professional", price: "SAR 4,000", description: "Priority processing", features: ["Priority processing", "Medical coordination", "WhatsApp support"], popular: true }, { id: "spt3", name: "Premium", price: "SAR 6,500", description: "VIP end-to-end", features: ["Door-to-door service", "Dedicated manager", "24/7 support"], popular: false }], faqs: [{ id: "sf1", question: "How long does visa processing take?", answer: "Visit visas 2-3 days, employment visas 7-10 days, family visas 10-14 days." }] },
  { id: "s2", title: "Business Setup Services", slug: "business-setup", category: "Mainland", status: "published", subServicesCount: 9, updatedAt: "2026-02-01", startingPrice: "SAR 12,000", heroImage: "", teamLeadId: "tm5", metaTitle: "UAE Business Setup", metaDescription: "Start your business in UAE", metaKeywords: "business setup, company formation", ...defaultServiceSections, tagline: "Launch Your Business in UAE" },
  { id: "s3", title: "PRO Services", slug: "pro", category: "General", status: "published", subServicesCount: 8, updatedAt: "2026-01-28", startingPrice: "SAR 500", heroImage: "", teamLeadId: "tm2", metaTitle: "UAE PRO Services", metaDescription: "Government liaison services", metaKeywords: "PRO, government", ...defaultServiceSections },
  { id: "s4", title: "Legal Services", slug: "legal", category: "General", status: "published", subServicesCount: 7, updatedAt: "2026-01-25", startingPrice: "SAR 1,500", heroImage: "", teamLeadId: "tm4", metaTitle: "Legal Services UAE", metaDescription: "Legal services", metaKeywords: "legal, contracts", ...defaultServiceSections },
  { id: "s5", title: "Attestation Services", slug: "attestation", category: "General", status: "published", subServicesCount: 6, updatedAt: "2026-01-20", startingPrice: "SAR 300", heroImage: "", teamLeadId: "tm2", metaTitle: "Attestation Services", metaDescription: "Document attestation", metaKeywords: "attestation, documents", ...defaultServiceSections },
  { id: "s6", title: "Translation Services", slug: "translation", category: "General", status: "published", subServicesCount: 5, updatedAt: "2026-01-18", startingPrice: "SAR 150", heroImage: "", teamLeadId: "tm2", metaTitle: "Translation Services", metaDescription: "Certified translation", metaKeywords: "translation, Arabic", ...defaultServiceSections },
  { id: "s7", title: "External Approvals", slug: "external-approvals", category: "General", status: "published", subServicesCount: 8, updatedAt: "2026-01-15", startingPrice: "SAR 500", heroImage: "", teamLeadId: "tm2", metaTitle: "External Approvals", metaDescription: "Government approvals", metaKeywords: "approvals, NOC", ...defaultServiceSections },
];

// ============================================
// CMS BLOG POSTS (Enhanced with content)
// ============================================
export interface HubBlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  /** Service UUID for API (category FK). */
  categoryId?: string | null;
  status: ContentStatus;
  author: string;
  publishedAt?: string;
  updatedAt: string;
  views: number;
  readTime?: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export const mockBlogPosts: HubBlogPost[] = [
  { id: "bp1", title: "Complete Guide to Starting a Business in UAE 2024", slug: "complete-guide-starting-business-uae-2024", category: "Business Setup", status: "published", author: "Sarah Hassan", publishedAt: "2024-01-10", updatedAt: "2024-01-10", views: 2840, excerpt: "Everything you need to know about company formation...", content: "<h2>Starting a Business in UAE</h2><p>The UAE offers one of the most attractive business environments in the world. With its strategic location, zero income tax, and world-class infrastructure, it's no wonder that entrepreneurs from around the globe are setting up businesses here.</p><h3>Types of Business Entities</h3><p>There are three main types of business structures in the UAE: Mainland, Freezone, and Offshore companies. Each has its own advantages depending on your business needs.</p>", image: "", tags: ["Business Setup", "UAE", "Company Formation"], metaTitle: "Complete Guide to Starting a Business in UAE 2024", metaDescription: "Everything about company formation in UAE", metaKeywords: "business, UAE, formation" },
  { id: "bp2", title: "Freezone vs Mainland: Which is Right for You?", slug: "freezone-vs-mainland-comparison", category: "Company Formation", status: "published", author: "Mohammed Rashid", publishedAt: "2024-01-05", updatedAt: "2024-01-05", views: 1920, excerpt: "A comprehensive comparison...", content: "<h2>Freezone vs Mainland</h2><p>One of the most common questions we receive from entrepreneurs is whether to set up in a free zone or on the mainland.</p>", image: "", tags: ["Free Zone", "Mainland"], metaTitle: "Freezone vs Mainland Comparison", metaDescription: "Compare freezone and mainland", metaKeywords: "freezone, mainland, comparison" },
  { id: "bp3", title: "UAE Golden Visa: Eligibility and Application", slug: "uae-golden-visa-guide", category: "Visa Services", status: "published", author: "Ahmed Al Mansoori", publishedAt: "2023-12-28", updatedAt: "2023-12-28", views: 3450, excerpt: "Learn about Golden Visa benefits...", content: "<h2>UAE Golden Visa Guide</h2><p>The Golden Visa program offers long-term residency for investors, entrepreneurs, scientists, and outstanding students.</p>", image: "", tags: ["Golden Visa", "Immigration"], metaTitle: "UAE Golden Visa Guide", metaDescription: "Golden Visa eligibility and application", metaKeywords: "golden visa, eligibility" },
  { id: "bp4", title: "Top 10 Business Activities in Dubai Freezone", slug: "top-business-activities-dubai-freezone", category: "Business Setup", status: "published", author: "Sarah Hassan", publishedAt: "2023-12-20", updatedAt: "2023-12-20", views: 1680, excerpt: "Discover the most popular activities...", content: "<h2>Top Business Activities</h2><p>Dubai's free zones support a wide range of business activities.</p>", image: "", tags: ["Business Activities", "Free Zone"], metaTitle: "Top Business Activities Dubai", metaDescription: "Popular business activities in Dubai", metaKeywords: "business activities, Dubai" },
  { id: "bp5", title: "Understanding UAE PRO Services", slug: "understanding-uae-pro-services", category: "PRO Services", status: "published", author: "Mohammed Rashid", publishedAt: "2023-12-15", updatedAt: "2023-12-15", views: 1240, excerpt: "What are PRO services...", content: "<h2>PRO Services Explained</h2><p>PRO (Public Relations Officer) services handle all government-related documentation on your behalf.</p>", image: "", tags: ["PRO Services"], metaTitle: "Understanding UAE PRO Services", metaDescription: "PRO services guide", metaKeywords: "PRO, services" },
  { id: "bp6", title: "2026 UAE Business Regulations Update", slug: "2026-uae-regulations-update", category: "Legal", status: "draft", author: "Sarah Hassan", updatedAt: "2026-02-08", views: 0, excerpt: "Upcoming changes to UAE regulations...", content: "<h2>2026 Regulatory Changes</h2><p>This article covers upcoming regulatory changes expected in 2026.</p>", image: "", tags: ["Regulations"], metaTitle: "UAE Regulations 2026", metaDescription: "2026 regulatory update", metaKeywords: "regulations, 2026" },
];

// ============================================
// AUDIT LOG
// ============================================
export interface AuditEntry {
  id: string;
  user: string;
  action: "create" | "update" | "delete" | "status_change" | "assign";
  module: string;
  target: string;
  details: string;
  timestamp: string;
}

export const mockAuditLog: AuditEntry[] = [
  { id: "a1", user: "Mr. Junaid K.M.", action: "create", module: "Leads", target: "L001", details: "Created lead: Mohammad Al-Rashid", timestamp: "2026-02-09T08:30:00Z" },
  { id: "a2", user: "Mrs. Shaikah", action: "status_change", module: "Leads", target: "L002", details: "Status: New → Contacted", timestamp: "2026-02-09T10:00:00Z" },
  { id: "a3", user: "Mr. Rajitha Nadishan", action: "update", module: "Leads", target: "L003", details: "Updated estimated value: SAR 30,000 → SAR 35,000", timestamp: "2026-02-08T16:30:00Z" },
  { id: "a4", user: "Sarah Hassan", action: "create", module: "Blog", target: "bp6", details: "Created draft: 2026 UAE Business Regulations Update", timestamp: "2026-02-08T14:00:00Z" },
  { id: "a5", user: "Mr. Abdul Hakeem", action: "assign", module: "Leads", target: "L004", details: "Lead assigned to Mr. Abdul Hakeem", timestamp: "2026-02-05T11:25:00Z" },
  { id: "a6", user: "Mr. Junaid K.M.", action: "update", module: "Services", target: "s1", details: "Updated Visa Services pricing", timestamp: "2026-02-01T09:00:00Z" },
  { id: "a7", user: "Mr. Rouf", action: "create", module: "News", target: "n4", details: "Created draft: Corporate Tax Update", timestamp: "2026-02-05T10:00:00Z" },
  { id: "a8", user: "Mr. Junaid K.M.", action: "delete", module: "FAQs", target: "f-old", details: "Deleted outdated FAQ entry", timestamp: "2026-01-28T15:00:00Z" },
  { id: "a9", user: "Mrs. Shaikah", action: "status_change", module: "Leads", target: "L007", details: "Status: Proposal → Won", timestamp: "2026-02-05T14:00:00Z" },
  { id: "a10", user: "Mr. Abdul Hakeem", action: "update", module: "Testimonials", target: "t1", details: "Updated testimonial content", timestamp: "2026-01-20T11:00:00Z" },
];

// ============================================
// INVOICES & RECEIPTS
// ============================================
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

export const INVOICE_STATUS_BADGE: Record<InvoiceStatus, string> = {
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-blue-100 text-blue-800",
  paid: "bg-green-100 text-green-800",
  overdue: "bg-red-100 text-red-800",
  cancelled: "bg-slate-100 text-slate-500",
};

export interface HubInvoice {
  id: string;
  invoiceNumber: string;
  type: "invoice" | "receipt";
  clientName: string;
  clientEmail: string;
  leadId?: string;
  /** From backend: "id - name (email)" when lead is linked */
  leadDisplay?: string;
  items: { description: string; qty: number; unitPrice: number }[];
  subtotal: number;
  vat: number;
  total: number;
  status: InvoiceStatus;
  issuedDate: string;
  dueDate?: string;
  paidDate?: string;
  notes: string;
}

export const mockInvoices: HubInvoice[] = [
  { id: "inv1", invoiceNumber: "INV-2026-001", type: "invoice", clientName: "Mohammad Al-Rashid", clientEmail: "mohammad@techventures.ae", leadId: "L001", items: [{ description: "Freezone License Setup", qty: 1, unitPrice: 15000 }, { description: "Visa Processing (3 visas)", qty: 3, unitPrice: 3500 }], subtotal: 25500, vat: 1275, total: 26775, status: "sent", issuedDate: "2026-02-09", dueDate: "2026-02-23", notes: "DMCC setup with 3 employment visas" },
  { id: "inv2", invoiceNumber: "INV-2026-002", type: "invoice", clientName: "Sarah Thompson", clientEmail: "sarah.t@globalcorp.com", leadId: "L002", items: [{ description: "Golden Visa Application", qty: 1, unitPrice: 15000 }], subtotal: 15000, vat: 750, total: 15750, status: "draft", issuedDate: "2026-02-08", notes: "Golden Visa for property investor" },
  { id: "inv3", invoiceNumber: "REC-2026-001", type: "receipt", clientName: "Priya Sharma", clientEmail: "priya@edufirst.in", leadId: "L007", items: [{ description: "Freezone License Setup", qty: 1, unitPrice: 18000 }, { description: "PRO Services (Annual)", qty: 1, unitPrice: 4000 }], subtotal: 22000, vat: 1100, total: 23100, status: "paid", issuedDate: "2026-02-05", paidDate: "2026-02-05", notes: "Full payment received" },
  { id: "inv4", invoiceNumber: "INV-2026-003", type: "invoice", clientName: "Li Wei Chen", clientEmail: "liwei@asiaimports.com", leadId: "L004", items: [{ description: "Trade Mark Registration", qty: 1, unitPrice: 3000 }, { description: "Annual PRO Services", qty: 1, unitPrice: 5000 }], subtotal: 8000, vat: 400, total: 8400, status: "overdue", issuedDate: "2026-01-15", dueDate: "2026-01-29", notes: "Trademark + PRO services" },
];
