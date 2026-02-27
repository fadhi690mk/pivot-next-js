"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { CostCalculator } from "@/components/calculator/CostCalculator";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export default function CalculatorPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24">
                <div className="container mx-auto px-4 section-dark pt-8">
                    <Breadcrumbs items={[{ label: "Cost Calculator" }]} />
                </div>

                {/* Calculator Section - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                                Cost Calculator
                            </span>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-white">
                                Calculate Your <span className="text-gradient-gold">Business Setup Cost</span>
                            </h1>
                            <p className="text-white/70 text-lg">
                                Get an instant estimate for your company formation in UAE. Choose your requirements and see the breakdown.
                            </p>
                        </motion.div>

                        <CostCalculator />
                    </div>
                </section>
            </main>
            <Footer />
            <FloatingButtons />
            <AIChatBox />
        </div>
    );
}
