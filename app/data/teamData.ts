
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
    linkedServices?: string[];
}

/** Travel-focused team — migrated from Pivot Travels positioning (Riyadh premium travel). */
export const teamMembers: TeamMember[] = [
    {
        id: "travel-director",
        name: "Senior Travel Director",
        role: "Head of Corporate Travel",
        department: "management",
        bio: "Leads our corporate travel division with deep expertise in business class bookings and executive travel programs. Ensures every corporate client receives white-glove service tailored to Saudi Arabian business travel requirements.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["Corporate Travel", "Business Class", "Account Management"],
    },
    {
        id: "vip-coordinator",
        name: "VIP Services Manager",
        role: "VIP & Ground Transportation",
        department: "management",
        bio: "Oversees our luxury fleet and VIP airport transfer services across Riyadh and Saudi Arabia. Coordinates premium chauffeur services, meet-and-greet, and special event transportation for discerning clients.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["VIP Transfers", "Luxury Fleet", "Airport Services"],
    },
    {
        id: "concierge-lead",
        name: "Lead Travel Concierge",
        role: "Personalized Concierge Services",
        department: "management",
        bio: "Provides dedicated concierge support for high-value clients—from restaurant reservations and event planning to custom itinerary design. Delivers the personalized attention Pivot Travels is known for.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["Concierge", "Custom Itineraries", "Special Requests"],
    },
    {
        id: "business-class-specialist",
        name: "Business Class Specialist",
        role: "Premium Flight Bookings",
        department: "team",
        bio: "Specialized in premium business class flights on major airlines worldwide. Secures priority booking, lounge access, and the best fares for executives and corporate travelers departing from Saudi Arabia.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["Business Class Flights", "Airline Partnerships", "Priority Booking"],
    },
    {
        id: "leisure-consultant",
        name: "Leisure Travel Consultant",
        role: "Holiday & Leisure Packages",
        department: "team",
        bio: "Designs memorable holiday and leisure packages for families and individuals. From all-inclusive vacations to adventure tours, she crafts travel experiences that exceed expectations.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["Holiday Packages", "Group Travel", "Leisure Travel"],
    },
    {
        id: "customer-relations",
        name: "Customer Relations Manager",
        role: "Client Support & Relations",
        department: "team",
        bio: "Your dedicated point of contact for inquiries, bookings, and post-travel support. Available around the clock to ensure a seamless experience from planning through arrival.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
        email: "info@pivot-travels.com",
        phone: "+966550518532",
        specializations: ["24/7 Support", "Client Relations", "Travel Coordination"],
    },
];

export const serviceNameMap: Record<string, string> = {
    "business-class": "Business Class Travel",
    "corporate-travel": "Corporate Travel Management",
    "vip-transfers": "VIP Airport Transfers",
    "hotel-bookings": "Luxury Hotel Bookings",
    "concierge": "Personalized Concierge",
    "holiday-packages": "Holiday & Leisure Packages",
};

/** Detect CMS team entries still using the old UAE business-setup template. */
export function isLegacyTeamData(team: TeamMember[]): boolean {
    if (team.length === 0) return false;
    const legacyMarkers = [
        "business-setup",
        "golden visa",
        "golden-visa",
        "pro services",
        "licensing",
        "uae",
        "dubai",
        "company formation",
        "junaid",
        "abdul hakeem",
    ];
    return team.some(
        (m) =>
            legacyMarkers.some(
                (marker) =>
                    m.bio.toLowerCase().includes(marker) ||
                    m.role.toLowerCase().includes(marker) ||
                    (m.linkedServices?.some((s) => s.includes("business-setup") || s.includes("visa") || s === "pro") ?? false)
            )
    );
}
