"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Building2, Globe2, Anchor, Check, ArrowRight, Calculator, HelpCircle } from "lucide-react";
import { CompanyFormationDetailPage } from "@/components/company-formation/CompanyFormationDetailPage";

const formationCards = [
    {
        id: "mainland",
        icon: Building2,
        title: "Mainland Company",
        description: "Establish your business in the heart of UAE with unrestricted trading capabilities",
        benefits: [
            "Trade with any business in UAE and internationally",
            "No restrictions on business activities",
            "Flexible visa allocation based on office space",
            "Eligible for government contracts",
            "Wide range of business activities available",
            "Physical office space options",
        ],
        requirements: [
            "Passport copies of shareholders",
            "Proof of address",
            "Business plan",
            "NOC (if applicable)",
        ],
        timeline: "7-14 business days",
        priceFrom: "AED 15,000",
        href: "/company-formation/mainland",
        color: "from-primary/20 to-primary/5",
    },
    {
        id: "freezone",
        icon: Globe2,
        title: "Freezone Company",
        description: "100% foreign ownership with tax benefits in designated economic zones",
        benefits: [
            "100% foreign ownership",
            "0% corporate and income tax",
            "Full repatriation of capital and profits",
            "Simple setup procedures",
            "No currency restrictions",
            "State-of-the-art infrastructure",
        ],
        requirements: [
            "Passport copies of shareholders",
            "Proof of address",
            "CV of shareholders",
            "Business plan (for some activities)",
        ],
        timeline: "3-7 business days",
        priceFrom: "AED 12,000",
        href: "/company-formation/freezone",
        color: "from-emerald-500/20 to-emerald-500/5",
    },
    {
        id: "offshore",
        icon: Anchor,
        title: "Offshore Company",
        description: "Ideal for international trading, holding assets, and global operations",
        benefits: [
            "International business operations",
            "Asset protection and holding",
            "No physical presence required",
            "Bank account opening support",
            "Privacy and confidentiality",
            "Tax optimization structure",
        ],
        requirements: [
            "Passport copies of shareholders",
            "Proof of address",
            "Bank reference letter",
            "Business description",
        ],
        timeline: "5-10 business days",
        priceFrom: "AED 8,000",
        href: "/company-formation/offshore",
        color: "from-blue-500/20 to-blue-500/5",
    },
];

const faqs = [
    {
        question: "Which type of company is best for me?",
        answer: "It depends on your business needs. Mainland is ideal for local trading, Freezone offers tax benefits and 100% ownership, while Offshore is perfect for international operations and asset holding.",
    },
    {
        question: "Can I change from Freezone to Mainland later?",
        answer: "Yes, it's possible to convert your company type, though the process involves re-registration and may have additional costs. Our team can guide you through the process.",
    },
    {
        question: "How long does the setup process take?",
        answer: "Setup time varies: Freezone companies can be established in 3-7 days, Mainland in 7-14 days, and Offshore in 5-10 days, depending on document readiness.",
    },
];

export default function CompanyFormationPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24">
                <div className="container mx-auto px-4 section-dark pt-8">
                    <Breadcrumbs items={[{ label: "Company Formation" }]} />
                </div>

                {/* Hero Section - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center max-w-3xl mx-auto mb-16"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                                Company Formation
                            </span>
                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                                Choose Your <span className="text-gradient-gold">Business Structure</span>
                            </h1>
                            <p className="text-white/70 text-lg">
                                We offer three types of company formation in UAE. Each has unique benefits tailored to different business needs.
                            </p>
                        </motion.div>

                        {/* Formation Cards */}
                        <div className="space-y-8">
                            {formationCards.map((formation, index) => (
                                <motion.div
                                    key={formation.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="card-premium overflow-hidden border-primary/20"
                                >
                                    <div className="grid lg:grid-cols-3 gap-0">
                                        {/* Main Info */}
                                        <div className={`p-8 bg-gradient-to-br ${formation.color}`}>
                                            <div className="w-14 h-14 rounded-xl bg-background/50 flex items-center justify-center mb-6">
                                                <formation.icon className="h-7 w-7 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3">{formation.title}</h3>
                                            <p className="text-muted-foreground mb-6">{formation.description}</p>

                                            <div className="space-y-4 mb-6">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-muted-foreground">Starting from</span>
                                                    <span className="text-xl font-bold text-primary">{formation.priceFrom}</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-muted-foreground">Timeline</span>
                                                    <span className="font-medium">{formation.timeline}</span>
                                                </div>
                                            </div>

                                            <Link href={formation.href}>
                                                <button className="btn-gold w-full flex items-center justify-center gap-2">
                                                    Learn More
                                                    <ArrowRight className="h-4 w-4" />
                                                </button>
                                            </Link>
                                        </div>

                                        {/* Benefits */}
                                        <div className="p-8 border-r border-border/30 bg-background/50">
                                            <h4 className="font-bold mb-4 text-lg">Benefits</h4>
                                            <ul className="space-y-3">
                                                {formation.benefits.map((benefit) => (
                                                    <li key={benefit} className="flex items-start gap-3">
                                                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <Check className="h-3 w-3 text-primary" />
                                                        </div>
                                                        <span className="text-sm">{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Requirements */}
                                        <div className="p-8 bg-background/30">
                                            <h4 className="font-bold mb-4 text-lg">Requirements</h4>
                                            <ul className="space-y-3 mb-6">
                                                {formation.requirements.map((req) => (
                                                    <li key={req} className="flex items-center gap-3 text-sm">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                        {req}
                                                    </li>
                                                ))}
                                            </ul>

                                            <a href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20a%20quote%20for%20company%20formation%20in%20UAE." target="_blank" rel="noopener noreferrer">
                                                <button className="w-full px-4 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors text-sm">
                                                    Get Quote on WhatsApp
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Comparison CTA - White */}
                <section className="section-padding section-light">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="card-premium p-8"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                                    <Calculator className="h-7 w-7 text-gold" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3 text-foreground">Calculate Your Cost</h3>
                                <p className="text-muted-foreground mb-6">
                                    Use our interactive calculator to get an instant estimate for your company formation.
                                </p>
                                <Link href="/calculator">
                                    <button className="btn-gold flex items-center gap-2">
                                        Open Calculator
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="card-premium p-8"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                                    <HelpCircle className="h-7 w-7 text-gold" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3 text-foreground">Need Help Deciding?</h3>
                                <p className="text-muted-foreground mb-6">
                                    Our experts will analyze your requirements and recommend the best option for you.
                                </p>
                                <a href="https://wa.me/971586323869?text=Hello%2C%20I%20need%20help%20deciding%20the%20best%20company%20formation%20option%20for%20my%20business." target="_blank" rel="noopener noreferrer">
                                    <button className="btn-gold flex items-center gap-2">
                                        Free Consultation
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FAQs - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-3xl font-display font-bold mb-4 text-white">
                                Frequently Asked <span className="text-gradient-gold">Questions</span>
                            </h2>
                        </motion.div>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={faq.question}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card-premium p-6 border-primary/20"
                                >
                                    <h4 className="font-bold mb-2 text-foreground">{faq.question}</h4>
                                    <p className="text-muted-foreground text-sm">{faq.answer}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <FloatingButtons />
            <AIChatBox />
        </div>
    );
}
