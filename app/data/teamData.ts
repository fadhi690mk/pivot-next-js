
export interface TeamMember {
    id: string;
    name: string;
    role: string;
    department: "management" | "team";
    bio: string;
    image: string;
    email?: string;
    phone?: string;
    specializations: string[];
    linkedServices?: string[]; // Service slugs
}

export const teamMembers: TeamMember[] = [
    // Management Team
    {
        id: "junaid-km",
        name: "Mr. Junaid K.M.",
        role: "Chief Executive Officer (CEO)",
        department: "management",
        bio: "As the driving force behind the company, Mr. Junaid K.M. leads with vision, integrity, and innovation. His leadership combines operational excellence with a client-first mindset, ensuring high-quality services, continuous growth, and long-term value for every client.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        email: "ceo@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Strategic Leadership", "Business Development", "Client Relations"],
    },
    {
        id: "abdul-hakeem",
        name: "Mr. Abdul Hakeem",
        role: "Public Relations Manager",
        department: "management",
        bio: "With deep expertise in government liaison and public relations, Mr. Abdul Hakeem ensures smooth coordination with authorities and seamless handling of official processes. His strong network and practical knowledge help clients navigate complex procedures with confidence and clarity.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        email: "pro@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Government Liaison", "Public Relations", "Official Processes"],
        linkedServices: ["pro"],
    },
    {
        id: "mohammed-shareef",
        name: "Mr. Mohammed Shareef",
        role: "Business Advisor",
        department: "management",
        bio: "Mr. Mohammed Shareef brings strategic insight and practical guidance to businesses at every stage. From startups to established enterprises, his advisory approach focuses on sustainable growth, compliance, and smart decision-making tailored to each client's goals.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
        email: "advisor@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Strategic Planning", "Sustainable Growth", "Compliance"],
        linkedServices: ["business-setup"],
    },

    // Team Members
    {
        id: "nishad-bukhari",
        name: "Mr. Nishad Bukhari",
        role: "Licensing & Regulatory Compliance Specialist",
        department: "team",
        bio: "Mr. Nishad Bukhari specializes in licensing, approvals, and regulatory compliance. With a keen eye for detail and up-to-date knowledge of regulations, he ensures businesses remain fully compliant while avoiding delays and complications.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
        email: "licensing@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Licensing", "Regulatory Compliance", "Government Approvals"],
        linkedServices: ["legal"],
    },
    {
        id: "rajitha-nadishan",
        name: "Mr. Rajitha Nadishan",
        role: "Business Development Consultant",
        department: "team",
        bio: "Focused on growth and opportunity, Mr. Rajitha Nadishan helps clients identify the right strategies to expand their business. His consultative approach bridges market insights with practical execution, turning ideas into successful ventures.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
        email: "bdc@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Market Strategy", "Business Expansion", "Venture Planning"],
        linkedServices: ["business-setup"],
    },
    {
        id: "shaikah",
        name: "Mrs. Shaikah",
        role: "Golden Visa Specialist",
        department: "team",
        bio: "Mrs. Shaikah is an expert in Golden Visa services, guiding clients through eligibility, documentation, and approvals with precision. Her personalized support and in-depth understanding make the long-term residency process smooth and stress-free.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
        email: "goldenvisa@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Golden Visa", "Long-term Residency", "Investor Visas"],
        linkedServices: ["visa"],
    },
    {
        id: "mohammed-fadhil",
        name: "Mr. Mohammed Fadhil M",
        role: "Web Design & Digital Solutions Specialist",
        department: "team",
        bio: "Blending creativity with technology, Mr. Mohammed Fadhil M delivers modern digital solutions including websites, PWAs, and custom applications. His focus is on performance, usability, and scalable digital growth for businesses.",
        image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&crop=face",
        email: "digital@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Web Development", "PWA", "Custom Applications"],
        linkedServices: ["digital"],
    },
    {
        id: "rouf",
        name: "Mr. Rouf",
        role: "Social Media & Digital Marketing Strategist",
        department: "team",
        bio: "Mr. Rouf crafts impactful digital marketing strategies that build brand presence and engagement. From content planning to campaign execution, he helps businesses connect with their audience and achieve measurable results online.",
        image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face",
        email: "marketing@alawamer.ae",
        phone: "+971586323869",
        specializations: ["Digital Marketing", "Social Media", "Campaign Strategy"],
        linkedServices: ["digital"],
    },
];

export const serviceNameMap: Record<string, string> = {
    "visa": "Visa Services",
    "business-setup": "Business Setup",
    "pro": "PRO Services",
    "legal": "Legal Services",
    "attestation": "Attestation",
    "translation": "Translation",
    "digital": "Digital Solutions",
    "external-approvals": "External Approvals",
};
