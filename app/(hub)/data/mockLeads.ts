export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
export type LeadSource = "contact_form" | "quote_request" | "calculator" | "whatsapp" | "phone" | "popup" | "referral" | "ai_chatbot";
export type LeadPriority = "low" | "medium" | "high" | "urgent";

export interface LeadNote {
  id: string;
  text: string;
  author: string;
  date: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  source: LeadSource;
  status: LeadStatus;
  priority: LeadPriority;
  serviceInterest: string;
  subService?: string;
  jurisdiction?: string;
  estimatedValue: number;
  assignedTo: string;
  createdAt: string;
  lastContactedAt?: string;
  notes: LeadNote[];
  tags: string[];
}

export const SOURCE_LABELS: Record<LeadSource, string> = {
  contact_form: "Contact Form",
  quote_request: "Quote Request",
  calculator: "Cost Calculator",
  whatsapp: "WhatsApp",
  phone: "Phone Call",
  popup: "Lead Popup",
  referral: "Referral",
  ai_chatbot: "AI Chatbot",
};

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal Sent",
  won: "Won",
  lost: "Lost",
};

export const STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-purple-100 text-purple-800",
  proposal: "bg-orange-100 text-orange-800",
  won: "bg-green-100 text-green-800",
  lost: "bg-red-100 text-red-800",
};

export const PRIORITY_COLORS: Record<LeadPriority, string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-red-50 text-red-700",
};

export const mockLeads: Lead[] = [
  {
    id: "L001",
    name: "Mohammad Al-Rashid",
    email: "mohammad@techventures.ae",
    phone: "+971 50 123 4567",
    company: "TechVentures FZCO",
    source: "calculator",
    status: "new",
    priority: "high",
    serviceInterest: "Business Setup",
    subService: "Freezone License",
    jurisdiction: "freezone",
    estimatedValue: 25000,
    assignedTo: "Mr. Rajitha Nadishan",
    createdAt: "2026-02-09T08:30:00Z",
    notes: [
      { id: "n1", text: "Interested in DMCC setup, 3 visas needed", author: "System", date: "2026-02-09T08:30:00Z" },
    ],
    tags: ["freezone", "tech", "priority"],
  },
  {
    id: "L002",
    name: "Sarah Thompson",
    email: "sarah.t@globalcorp.com",
    phone: "+971 55 987 6543",
    company: "GlobalCorp Ltd",
    source: "contact_form",
    status: "contacted",
    priority: "medium",
    serviceInterest: "Visa Services",
    subService: "Golden Visa",
    estimatedValue: 15000,
    assignedTo: "Mrs. Shaikah",
    createdAt: "2026-02-08T14:15:00Z",
    lastContactedAt: "2026-02-09T10:00:00Z",
    notes: [
      { id: "n2", text: "Property investor, SAR 2M+ in real estate", author: "Mrs. Shaikah", date: "2026-02-09T10:00:00Z" },
      { id: "n3", text: "Sent Golden Visa eligibility checklist", author: "Mrs. Shaikah", date: "2026-02-09T10:05:00Z" },
    ],
    tags: ["golden-visa", "investor"],
  },
  {
    id: "L003",
    name: "Ahmed Youssef",
    email: "ahmed.y@startup.io",
    phone: "+971 52 456 7890",
    company: "Startup.io",
    source: "quote_request",
    status: "qualified",
    priority: "high",
    serviceInterest: "Business Setup",
    subService: "Mainland Company Formation",
    jurisdiction: "mainland",
    estimatedValue: 35000,
    assignedTo: "Mr. Rajitha Nadishan",
    createdAt: "2026-02-07T09:00:00Z",
    lastContactedAt: "2026-02-08T16:30:00Z",
    notes: [
      { id: "n4", text: "Needs mainland license + 5 visas + PRO", author: "Mr. Rajitha Nadishan", date: "2026-02-08T16:30:00Z" },
    ],
    tags: ["mainland", "startup", "multi-service"],
  },
  {
    id: "L004",
    name: "Li Wei Chen",
    email: "liwei@asiaimports.com",
    phone: "+971 56 321 0987",
    company: "Asia Imports FZE",
    source: "whatsapp",
    status: "proposal",
    priority: "urgent",
    serviceInterest: "PRO Services",
    subService: "Trade Mark Registration",
    estimatedValue: 8000,
    assignedTo: "Mr. Abdul Hakeem",
    createdAt: "2026-02-05T11:20:00Z",
    lastContactedAt: "2026-02-09T09:15:00Z",
    notes: [
      { id: "n5", text: "Proposal sent for annual PRO + trademark registration", author: "Mr. Abdul Hakeem", date: "2026-02-09T09:15:00Z" },
      { id: "n6", text: "Follow-up call scheduled for Feb 10", author: "Mr. Abdul Hakeem", date: "2026-02-09T09:20:00Z" },
    ],
    tags: ["pro", "trademark", "existing-client"],
  },
  {
    id: "L005",
    name: "Fatima Al-Suwaidi",
    email: "fatima@localdesign.ae",
    phone: "+971 54 789 0123",
    company: "Local Design Studio",
    source: "popup",
    status: "new",
    priority: "low",
    serviceInterest: "Translation Services",
    estimatedValue: 2000,
    assignedTo: "Mr. Abdul Hakeem",
    createdAt: "2026-02-09T07:45:00Z",
    notes: [],
    tags: ["translation"],
  },
  {
    id: "L006",
    name: "James Miller",
    email: "james@ukproperties.co.uk",
    phone: "+44 7700 900461",
    company: "UK Properties Group",
    source: "phone",
    status: "qualified",
    priority: "high",
    serviceInterest: "Business Setup",
    subService: "Offshore Company",
    jurisdiction: "offshore",
    estimatedValue: 18000,
    assignedTo: "Mr. Rajitha Nadishan",
    createdAt: "2026-02-06T13:00:00Z",
    lastContactedAt: "2026-02-08T11:00:00Z",
    notes: [
      { id: "n7", text: "UK-based investor, wants offshore for asset protection", author: "Mr. Rajitha Nadishan", date: "2026-02-08T11:00:00Z" },
    ],
    tags: ["offshore", "international", "asset-protection"],
  },
  {
    id: "L007",
    name: "Priya Sharma",
    email: "priya@edufirst.in",
    phone: "+91 98765 43210",
    company: "EduFirst Academy",
    source: "calculator",
    status: "won",
    priority: "medium",
    serviceInterest: "Business Setup",
    subService: "Freezone License",
    jurisdiction: "freezone",
    estimatedValue: 22000,
    assignedTo: "Mr. Rajitha Nadishan",
    createdAt: "2026-01-20T10:00:00Z",
    lastContactedAt: "2026-02-05T14:00:00Z",
    notes: [
      { id: "n8", text: "License issued successfully. Client very satisfied.", author: "Mr. Rajitha Nadishan", date: "2026-02-05T14:00:00Z" },
    ],
    tags: ["freezone", "education", "completed"],
  },
  {
    id: "L008",
    name: "Omar Khalil",
    email: "omar.k@oilgas.ae",
    phone: "+971 50 555 6666",
    company: "Gulf Oil & Gas LLC",
    source: "referral",
    status: "contacted",
    priority: "urgent",
    serviceInterest: "Legal Services",
    subService: "Contract Drafting",
    estimatedValue: 12000,
    assignedTo: "Mr. Nishad Bukhari",
    createdAt: "2026-02-08T08:00:00Z",
    lastContactedAt: "2026-02-09T07:30:00Z",
    notes: [
      { id: "n9", text: "Needs urgent contract review for JV agreement", author: "Mr. Nishad Bukhari", date: "2026-02-09T07:30:00Z" },
    ],
    tags: ["legal", "urgent", "oil-gas"],
  },
  {
    id: "L009",
    name: "Elena Rodriguez",
    email: "elena@beautybrand.com",
    phone: "+971 58 111 2222",
    company: "Beauty Brand MENA",
    source: "contact_form",
    status: "lost",
    priority: "medium",
    serviceInterest: "Attestation Services",
    estimatedValue: 3000,
    assignedTo: "Mr. Abdul Hakeem",
    createdAt: "2026-01-25T15:00:00Z",
    lastContactedAt: "2026-02-02T10:00:00Z",
    notes: [
      { id: "n10", text: "Went with a competitor. Price was the deciding factor.", author: "Mr. Abdul Hakeem", date: "2026-02-02T10:00:00Z" },
    ],
    tags: ["attestation", "lost-price"],
  },
  {
    id: "L010",
    name: "Khalid Hassan",
    email: "khalid@constructco.ae",
    phone: "+971 50 999 8888",
    company: "ConstructCo LLC",
    source: "quote_request",
    status: "proposal",
    priority: "high",
    serviceInterest: "External Approvals",
    subService: "Municipality Approval",
    estimatedValue: 5500,
    assignedTo: "Mr. Abdul Hakeem",
    createdAt: "2026-02-04T12:00:00Z",
    lastContactedAt: "2026-02-08T15:00:00Z",
    notes: [
      { id: "n11", text: "Needs Dubai Municipality + SIRA approvals for new office", author: "Mr. Abdul Hakeem", date: "2026-02-08T15:00:00Z" },
    ],
    tags: ["approvals", "construction"],
  },
  {
    id: "L011",
    name: "Anna Petrova",
    email: "anna@rusexport.ru",
    phone: "+971 52 333 4444",
    source: "whatsapp",
    status: "new",
    priority: "medium",
    serviceInterest: "Visa Services",
    subService: "Family Visa",
    estimatedValue: 7500,
    assignedTo: "Mrs. Shaikah",
    createdAt: "2026-02-09T06:00:00Z",
    notes: [
      { id: "n12", text: "WhatsApp inquiry: needs family visa for spouse + 2 children", author: "System", date: "2026-02-09T06:00:00Z" },
    ],
    tags: ["visa", "family"],
  },
  {
    id: "L012",
    name: "David Kim",
    email: "david.kim@fintech.kr",
    phone: "+82 10 9876 5432",
    company: "FinTech Korea",
    source: "referral",
    status: "qualified",
    priority: "high",
    serviceInterest: "Business Setup",
    subService: "Freezone License",
    jurisdiction: "freezone",
    estimatedValue: 40000,
    assignedTo: "Mr. Rajitha Nadishan",
    createdAt: "2026-02-03T09:00:00Z",
    lastContactedAt: "2026-02-07T16:00:00Z",
    notes: [
      { id: "n13", text: "Korean fintech company expanding to MENA. Needs DIFC or ADGM license.", author: "Mr. Rajitha Nadishan", date: "2026-02-07T16:00:00Z" },
    ],
    tags: ["freezone", "fintech", "international", "high-value"],
  },
];
