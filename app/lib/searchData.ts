/**
 * Searchable data for global search
 * Centralized search index for SEO-friendly navigation
 */

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  type: "page" | "service" | "subcategory" | "blog" | "team" | "news";
  href: string;
  keywords: string[];
  category?: string;
  price?: string;
}

// Main pages
export const pages: SearchItem[] = [
  {
    id: "home",
    title: "Home",
    description: "Pivot Travels & Tourism - Your Gateway to Business Success in UAE",
    type: "page",
    href: "/",
    keywords: ["home", "main", "start", "business", "uae"],
  },
  {
    id: "about",
    title: "About Us",
    description: "Learn about our mission, vision, and 10+ years of experience",
    type: "page",
    href: "/about",
    keywords: ["about", "company", "mission", "vision", "team", "history"],
  },
  {
    id: "services",
    title: "Our Services",
    description: "Comprehensive business solutions in UAE",
    type: "page",
    href: "/services",
    keywords: ["services", "solutions", "business"],
  },
  {
    id: "calculator",
    title: "Cost Calculator",
    description: "Calculate your business setup cost instantly",
    type: "page",
    href: "/calculator",
    keywords: ["calculator", "cost", "price", "estimate", "quote"],
  },
  {
    id: "contact",
    title: "Contact Us",
    description: "Get in touch with our experts",
    type: "page",
    href: "/contact",
    keywords: ["contact", "phone", "email", "address", "location"],
  },
  {
    id: "blog",
    title: "Blog & News",
    description: "Latest insights and guides for business in UAE",
    type: "page",
    href: "/blog",
    keywords: ["blog", "news", "articles", "guides"],
  },
  {
    id: "news",
    title: "News",
    description: "Company news and updates",
    type: "page",
    href: "/news",
    keywords: ["news", "updates", "announcements"],
  },
];

// Main service categories
export const serviceCategories: SearchItem[] = [
  {
    id: "business-setup",
    title: "Business Setup",
    description: "Complete company formation solutions for mainland, freezone, and offshore",
    type: "service",
    href: "/services/business-setup",
    keywords: ["business", "setup", "company", "formation", "license"],
    category: "All",
    price: "From SAR 12,000",
  },
  {
    id: "visa-services",
    title: "Visa Services",
    description: "All types of UAE visas including employment, investor, and Golden Visa",
    type: "service",
    href: "/services/visa",
    keywords: ["visa", "employment", "investor", "golden", "residency"],
    category: "All",
    price: "From SAR 3,500",
  },
  {
    id: "pro-services",
    title: "PRO Services",
    description: "Government liaison and document processing",
    type: "service",
    href: "/services/pro",
    keywords: ["pro", "government", "liaison", "documents", "clearing"],
    category: "All",
    price: "From SAR 5,000",
  },
  {
    id: "legal-services",
    title: "Legal Services",
    description: "Legal documentation, contracts, and compliance advisory",
    type: "service",
    href: "/services/legal",
    keywords: ["legal", "contracts", "compliance", "advisory", "law"],
    category: "All",
    price: "From SAR 2,000",
  },
  {
    id: "attestation",
    title: "Attestation Services",
    description: "Document attestation from embassies and ministries",
    type: "service",
    href: "/services/attestation",
    keywords: ["attestation", "embassy", "mofa", "certificate", "legalization"],
    category: "All",
    price: "From SAR 500",
  },
  {
    id: "translation",
    title: "Translation Services",
    description: "Certified legal translation in Arabic and English",
    type: "service",
    href: "/services/translation",
    keywords: ["translation", "arabic", "english", "legal", "certified"],
    category: "All",
    price: "From SAR 150/page",
  },
  {
    id: "external-approvals",
    title: "External Approvals",
    description: "Government approvals and NOC processing from all Dubai authorities",
    type: "service",
    href: "/services/external-approvals",
    keywords: ["approvals", "noc", "permit", "khda", "municipality", "rta", "rera", "sira", "customs"],
    category: "All",
    price: "From SAR 500",
  },
];

// Sub-services (detailed)
export const subServices: SearchItem[] = [
  // Business Setup Sub-services
  {
    id: "mainland-license",
    title: "Mainland Trade License",
    description: "Trade freely across UAE with DED license",
    type: "subcategory",
    href: "/services/business-setup/mainland-license",
    keywords: ["mainland", "trade", "license", "ded", "dubai"],
    category: "Mainland",
    price: "From SAR 15,000",
  },
  {
    id: "freezone-license",
    title: "Freezone License",
    description: "100% ownership with tax benefits",
    type: "subcategory",
    href: "/services/business-setup/freezone-license",
    keywords: ["freezone", "license", "ownership", "tax", "free"],
    category: "Freezone",
    price: "From SAR 12,000",
  },
  {
    id: "offshore-company",
    title: "Offshore Company",
    description: "International business operations and asset protection",
    type: "subcategory",
    href: "/services/business-setup/offshore-company",
    keywords: ["offshore", "international", "asset", "protection"],
    category: "Offshore",
    price: "From SAR 8,000",
  },
  {
    id: "commercial-license",
    title: "Commercial License",
    description: "For trading and general commercial activities",
    type: "subcategory",
    href: "/services/business-setup/commercial-license",
    keywords: ["commercial", "trading", "import", "export"],
    category: "Mainland",
    price: "From SAR 18,000",
  },
  {
    id: "professional-license",
    title: "Professional License",
    description: "For consultancy and professional services",
    type: "subcategory",
    href: "/services/business-setup/professional-license",
    keywords: ["professional", "consultancy", "services"],
    category: "Mainland",
    price: "From SAR 12,000",
  },
  // Visa Sub-services
  {
    id: "employment-visa",
    title: "Employment Visa",
    description: "Work permits for employees",
    type: "subcategory",
    href: "/services/visa/employment",
    keywords: ["employment", "work", "permit", "employee"],
    category: "All",
    price: "From SAR 3,500",
  },
  {
    id: "investor-visa",
    title: "Investor Visa",
    description: "Residency for business owners and investors",
    type: "subcategory",
    href: "/services/visa/investor",
    keywords: ["investor", "owner", "partner", "residency"],
    category: "All",
    price: "From SAR 5,000",
  },
  {
    id: "golden-visa",
    title: "Golden Visa",
    description: "10-year residency for qualified investors",
    type: "subcategory",
    href: "/services/visa/golden",
    keywords: ["golden", "10 year", "long term", "premium"],
    category: "All",
    price: "From SAR 15,000",
  },
  {
    id: "family-visa",
    title: "Family Visa",
    description: "Sponsor your family members in UAE",
    type: "subcategory",
    href: "/services/visa/family",
    keywords: ["family", "spouse", "children", "dependents"],
    category: "All",
    price: "From SAR 2,500",
  },
];

// Blog posts
export const blogPosts: SearchItem[] = [
  {
    id: "blog-1",
    title: "Complete Guide to Starting a Business in UAE 2024",
    description: "Everything about company formation, licensing, and visa processing",
    type: "blog",
    href: "/blog/complete-guide-starting-business-uae-2024",
    keywords: ["guide", "business", "start", "2024", "formation"],
  },
  {
    id: "blog-2",
    title: "Freezone vs Mainland: Which is Right for You?",
    description: "Comprehensive comparison for choosing jurisdiction",
    type: "blog",
    href: "/blog/freezone-vs-mainland-comparison",
    keywords: ["freezone", "mainland", "comparison", "difference"],
  },
  {
    id: "blog-3",
    title: "UAE Golden Visa: Eligibility and Application",
    description: "Learn about Golden Visa benefits and how to apply",
    type: "blog",
    href: "/blog/uae-golden-visa-guide",
    keywords: ["golden visa", "eligibility", "application", "10 year"],
  },
];

// Team members
export const teamMembers: SearchItem[] = [
  {
    id: "team-1",
    title: "Ahmed Al Rashid",
    description: "Senior Business Consultant - Company Formation Expert",
    type: "team",
    href: "/team/ahmed-al-rashid",
    keywords: ["ahmed", "consultant", "formation", "expert"],
  },
  {
    id: "team-2",
    title: "Sarah Mitchell",
    description: "Visa Services Manager - Immigration Specialist",
    type: "team",
    href: "/team/sarah-mitchell",
    keywords: ["sarah", "visa", "immigration", "manager"],
  },
  {
    id: "team-3",
    title: "Mohammed Hassan",
    description: "PRO Services Lead - Government Liaison Expert",
    type: "team",
    href: "/team/mohammed-hassan",
    keywords: ["mohammed", "pro", "government", "liaison"],
  },
];

// Combined search index
export const allSearchItems: SearchItem[] = [
  ...pages,
  ...serviceCategories,
  ...subServices,
  ...blogPosts,
  ...teamMembers,
];

// Search function
export function searchItems(query: string, filter?: SearchItem["type"]): SearchItem[] {
  const normalizedQuery = query.toLowerCase().trim();
  
  if (!normalizedQuery) return [];
  
  let items = allSearchItems;
  
  if (filter) {
    items = items.filter((item) => item.type === filter);
  }
  
  return items
    .filter((item) => {
      const searchText = `${item.title} ${item.description} ${item.keywords.join(" ")}`.toLowerCase();
      return searchText.includes(normalizedQuery);
    })
    .slice(0, 8); // Limit results
}

// Get suggestions (for empty query) – static pages only, no dynamic/CMS data
export function getSuggestions(): SearchItem[] {
  return [
    pages.find((p) => p.id === "contact")!,
    pages.find((p) => p.id === "services")!, // Formation / Our Services
    pages.find((p) => p.id === "news")!,
    pages.find((p) => p.id === "blog")!,
    pages.find((p) => p.id === "calculator")!,
    pages.find((p) => p.id === "about")!,
    pages.find((p) => p.id === "home")!,
  ].filter(Boolean);
}
