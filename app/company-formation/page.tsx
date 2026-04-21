"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ArrowRight, Calculator, HelpCircle } from "lucide-react";
import { FormationCard } from "./FormationCard";
import { fetchFormationsWithDetailsAction } from "./actions";
import { useState, useEffect } from "react";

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
    const [formationCards, setFormationCards] = useState<any[]>([]);

    useEffect(() => {
        fetchFormationsWithDetailsAction().then(setFormationCards);
    }, []);
    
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
                            <FormationCard
                                key={formation.slug}
                                formation={formation}
                                index={index}
                                />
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
                                    className="card-premium p-6"
                                >
                                    <h3 className="text-lg font-semibold mb-2 text-foreground">{faq.question}</h3>
                                    <p className="text-muted-foreground">{faq.answer}</p>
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
