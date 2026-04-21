import { Building2, Globe2, Anchor } from "lucide-react";

export interface FormationStep {
  step: number;
  title: string;
  description: string;
}

export interface FormationDetail {
  id: string;
  slug: string;
  icon: keyof typeof import("lucide-react");
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  benefits: string[];
  requirements: string[];
  timeline: string;
  priceFrom: string;
  steps: FormationStep[];
  faqs: { question: string; answer: string }[];
  whatsappText: string;
}

export const formationDetails: Record<string, FormationDetail> = {
  mainland: {
    id: "mainland",
    slug: "mainland",
    icon: "Building2",
    title: "Mainland Company Formation",
    tagline: "Establish Your Business in the Heart of UAE",
    description: "Set up your mainland company with unrestricted trading capabilities across the UAE and beyond.",
    longDescription: "A mainland company (also known as an onshore company) is registered with the Department of Economic Development (DED) and can operate anywhere in the UAE. This is the most versatile business structure, allowing you to trade freely with any business, bid for government contracts, and access a wide range of business activities without geographical restrictions.",
    benefits: [
      "Trade with any business in UAE and internationally",
      "No restrictions on business activities",
      "Flexible visa allocation based on office space",
      "Eligible for government contracts and tenders",
      "Wide range of 2,000+ business activities available",
      "Physical office space options in prime locations",
      "Can open multiple branches across UAE",
      "Access to local market without restrictions",
    ],
    requirements: [
      "Passport copies of all shareholders (valid for 6+ months)",
      "Proof of address (utility bill or bank statement)",
      "Detailed business plan",
      "NOC from current sponsor (if applicable)",
      "Passport-sized photographs",
      "Emirates ID (for UAE residents)",
      "Initial approval from DED",
      "Office lease agreement (Ejari)",
    ],
    timeline: "7-14 business days",
    priceFrom: "AED 15,000",
    steps: [
      { step: 1, title: "Choose Business Activity", description: "Select from 2,000+ available business activities that align with your business goals." },
      { step: 2, title: "Select Trade Name", description: "Reserve a unique trade name that complies with DED naming conventions and guidelines." },
      { step: 3, title: "Get Initial Approval", description: "Submit your application for initial approval from the Department of Economic Development." },
      { step: 4, title: "Prepare Documents", description: "Gather and prepare all required documents including MOA, lease agreement, and shareholder details." },
      { step: 5, title: "Office Space & Ejari", description: "Secure a physical office space and register your tenancy contract (Ejari) with the authorities." },
      { step: 6, title: "License Issuance", description: "Receive your trade license and start your business operations in the UAE." },
    ],
    faqs: [
      { question: "Do I need a local sponsor for a mainland company?", answer: "Since June 2021, most business activities allow 100% foreign ownership for mainland companies. However, some specific activities may still require a local service agent. Our team will advise you based on your chosen activity." },
      { question: "What types of licenses are available for mainland?", answer: "There are three main types: Commercial License (for trading), Professional License (for services and consultancy), and Industrial License (for manufacturing). Each has specific requirements and permitted activities." },
      { question: "How many visas can I get with a mainland company?", answer: "Visa allocation depends on your office space size. Generally, you can get 1 visa per 9 sqm of office space. Larger offices allow more visa allocations for your employees." },
      { question: "Can I convert my freezone company to mainland?", answer: "Yes, conversion is possible but involves closing the freezone entity and registering a new mainland company. Our team handles the entire transition process to ensure minimal disruption." },
    ],
    whatsappText: "Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Mainland%20company%20formation%20in%20UAE.",
  },
  freezone: {
    id: "freezone",
    slug: "freezone",
    icon: "Globe2",
    title: "Freezone Company Formation",
    tagline: "100% Foreign Ownership with Tax Benefits",
    description: "Establish your business in a designated economic zone with full ownership and tax advantages.",
    longDescription: "A freezone company is established within a designated economic zone that offers special incentives including 100% foreign ownership, tax exemptions, and simplified setup procedures. Each freezone caters to specific industries and business activities, providing tailored infrastructure and support services for businesses in sectors ranging from technology to media, healthcare, and trading.",
    benefits: [
      "100% foreign ownership guaranteed",
      "0% corporate and personal income tax",
      "Full repatriation of capital and profits",
      "Simple and fast setup procedures",
      "No currency restrictions",
      "State-of-the-art infrastructure and facilities",
      "Pre-built office solutions and flexi-desks available",
      "Industry-specific networking opportunities",
    ],
    requirements: [
      "Passport copies of all shareholders (valid for 6+ months)",
      "Proof of residential address",
      "CV/resume of shareholders and directors",
      "Business plan (required for some activities)",
      "Passport-sized photographs",
      "Bank reference letter",
      "Completed application form",
      "No Objection Certificate (if UAE resident)",
    ],
    timeline: "3-7 business days",
    priceFrom: "AED 12,000",
    steps: [
      { step: 1, title: "Select Freezone", description: "Choose the most suitable freezone based on your business activity, budget, and location preference." },
      { step: 2, title: "Choose License Type", description: "Select between trading, service, or industrial license based on your business operations." },
      { step: 3, title: "Reserve Company Name", description: "Submit your preferred company name for approval by the freezone authority." },
      { step: 4, title: "Submit Application", description: "Complete and submit the application form along with all required supporting documents." },
      { step: 5, title: "Sign Agreement", description: "Review and sign the lease agreement and other freezone documentation." },
      { step: 6, title: "Receive License", description: "Get your trade license, establishment card, and begin your business operations." },
    ],
    faqs: [
      { question: "Which freezone should I choose?", answer: "The best freezone depends on your business activity, budget, and location needs. Popular options include DMCC (commodities), DAFZA (general trading), Dubai Internet City (tech), and IFZA (cost-effective). We'll recommend the best fit for your specific needs." },
      { question: "Can a freezone company do business within the UAE?", answer: "Freezone companies can trade internationally and with other freezone companies directly. To sell goods within the UAE mainland, you'll need to work through a local distributor or obtain a dual license. Some freezones now offer dual licensing options." },
      { question: "What is a flexi-desk and is it sufficient?", answer: "A flexi-desk is a shared workspace solution that provides a registered business address. It's sufficient for obtaining a trade license and visa allocation (usually 1-3 visas) and is the most cost-effective option for startups and small businesses." },
      { question: "Are there any hidden costs?", answer: "We provide transparent pricing with no hidden costs. Your package typically includes the license fee, visa allocation, and basic office solution. Additional costs may include visa processing, medical tests, and Emirates ID for each employee." },
    ],
    whatsappText: "Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Freezone%20company%20formation%20in%20UAE.",
  },
  offshore: {
    id: "offshore",
    slug: "offshore",
    icon: "Anchor",
    title: "Offshore Company Formation",
    tagline: "International Operations & Asset Protection",
    description: "Set up an offshore entity ideal for international trading, holding assets, and global operations.",
    longDescription: "An offshore company in the UAE is a legal entity registered in a designated offshore jurisdiction like JAFZA or RAK ICC. Unlike mainland and freezone companies, offshore entities are designed primarily for international business operations, asset holding, and wealth management. They offer maximum privacy, tax optimization, and flexibility without requiring a physical presence in the UAE.",
    benefits: [
      "International business operations without UAE restrictions",
      "Asset protection and holding capabilities",
      "No physical office presence required",
      "Bank account opening support in UAE",
      "Maximum privacy and confidentiality",
      "Tax optimization structure",
      "Can own property in designated areas",
      "Multiple shareholding structures available",
    ],
    requirements: [
      "Passport copies of all shareholders (valid for 6+ months)",
      "Proof of residential address (attested)",
      "Bank reference letter from existing bank",
      "Detailed business description and purpose",
      "CV/resume of directors",
      "Source of funds declaration",
      "Due diligence documents",
      "Notarized documents (if applicable)",
    ],
    timeline: "5-10 business days",
    priceFrom: "AED 8,000",
    steps: [
      { step: 1, title: "Choose Jurisdiction", description: "Select the most suitable offshore jurisdiction (JAFZA Offshore or RAK ICC) based on your business needs." },
      { step: 2, title: "Reserve Company Name", description: "Submit your preferred company name for approval by the offshore registry authority." },
      { step: 3, title: "Prepare Documents", description: "Gather and prepare all required documents including attested passport copies and reference letters." },
      { step: 4, title: "Submit Application", description: "File the incorporation application along with all supporting documentation and fees." },
      { step: 5, title: "Company Registration", description: "Upon approval, the company is registered and you receive the Certificate of Incorporation." },
      { step: 6, title: "Bank Account Setup", description: "Open a corporate bank account in the UAE with our assistance and start your operations." },
    ],
    faqs: [
      { question: "Can an offshore company operate within the UAE?", answer: "Offshore companies cannot conduct business within the UAE. They are designed for international trading, invoicing, holding assets, and managing investments. For UAE operations, a mainland or freezone company is required." },
      { question: "Can I get a residence visa with an offshore company?", answer: "Offshore companies do not provide residence visas. If you need a UAE residence visa, you can set up a freezone company alongside your offshore entity, or explore other visa options with our team." },
      { question: "Can an offshore company own property in the UAE?", answer: "Yes, offshore companies registered in certain jurisdictions (like JAFZA) can own property in designated freehold areas in Dubai, making them ideal for real estate investment and holding." },
      { question: "What are the annual renewal costs?", answer: "Annual renewal costs typically include the registration renewal fee, registered agent fee, and any additional services. Costs are generally lower than mainland and freezone companies. We provide a clear breakdown of all fees upfront." },
    ],
    whatsappText: "Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Offshore%20company%20formation%20in%20UAE.",
  },
};
