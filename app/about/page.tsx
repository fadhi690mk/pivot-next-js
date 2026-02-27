"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Target, Eye, Award, Users, Clock, Shield, CheckCircle } from "lucide-react";

// Fallback to img for external unsplash images to strictly follow simple migration
// optimized next/image would require configuration

const milestones = [
    { year: "2014", title: "Founded", description: "Started operations in Dubai" },
    { year: "2016", title: "Expansion", description: "Opened freezone services" },
    { year: "2018", title: "500+ Clients", description: "Milestone reached" },
    { year: "2020", title: "Digital First", description: "Online services launched" },
    { year: "2023", title: "1000+ Companies", description: "Formed across UAE" },
];

const values = [
    {
        icon: Shield,
        title: "Trustworthy",
        description: "Government approved with full transparency in all our dealings.",
    },
    {
        icon: Clock,
        title: "Fast & Efficient",
        description: "Quick turnaround times with streamlined processes.",
    },
    {
        icon: Users,
        title: "Expert Team",
        description: "Experienced professionals who understand your business needs.",
    },
    {
        icon: Award,
        title: "Quality Service",
        description: "Dedicated to excellence in every aspect of our service.",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            <Header />
            <main className="pt-24">
                <div className="container mx-auto px-4 section-dark pt-8">
                    <Breadcrumbs items={[{ label: "About Us" }]} />
                </div>

                {/* Hero Section - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                                    About Us
                                </span>
                                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                                    Your Trusted Partner for
                                    <span className="text-gradient-gold"> Business Success</span> in UAE
                                </h1>
                                <p className="text-white/70 text-lg mb-6">
                                    Al Awamer Al Sareeah is a leading business setup consultancy in the UAE,
                                    providing comprehensive solutions for company formation, visa services,
                                    and PRO services since 2014.
                                </p>
                                <p className="text-white/70 mb-8">
                                    With over 10 years of experience and 1000+ successful company formations,
                                    we have established ourselves as the go-to partner for entrepreneurs and
                                    businesses looking to establish their presence in the UAE.
                                </p>

                                <div className="grid grid-cols-3 gap-6">
                                    {[
                                        { value: "10+", label: "Years Experience" },
                                        { value: "1000+", label: "Companies Formed" },
                                        { value: "98%", label: "Success Rate" },
                                    ].map((stat) => (
                                        <div key={stat.label} className="text-center">
                                            <div className="text-3xl font-display font-bold text-gold">{stat.value}</div>
                                            <div className="text-sm text-white/70">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="relative"
                            >
                                <div className="card-premium p-8 rounded-2xl">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop"
                                        alt="Dubai Skyline"
                                        className="w-full h-64 object-cover rounded-xl mb-6"
                                    />
                                    <div className="space-y-4">
                                        {["Government Licensed", "ISO Certified", "Trusted by 1000+ Clients"].map((item) => (
                                            <div key={item} className="flex items-center gap-3">
                                                <CheckCircle className="h-5 w-5 text-gold" />
                                                <span className="font-medium text-white">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision - White */}
                <section className="section-padding section-light">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="card-premium p-8"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                                    <Target className="h-7 w-7 text-gold" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white">Our Mission</h3>
                                <p className="text-white/80">
                                    To provide comprehensive, efficient, and reliable business setup solutions
                                    that empower entrepreneurs and businesses to establish and grow their
                                    presence in the UAE with confidence and ease.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="card-premium p-8"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                                    <Eye className="h-7 w-7 text-gold" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white">Our Vision</h3>
                                <p className="text-white/80">
                                    To be the most trusted and preferred business setup consultancy in the UAE,
                                    known for our expertise, integrity, and commitment to client success in
                                    every aspect of their business journey.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">
                                Our Core <span className="text-gradient-gold">Values</span>
                            </h2>
                            <p className="text-white/70">
                                The principles that guide everything we do
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card-premium p-6 text-center"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mx-auto mb-4">
                                        <value.icon className="h-6 w-6 text-gold" />
                                    </div>
                                    <h4 className="font-bold mb-2 text-white">{value.title}</h4>
                                    <p className="text-sm text-white/70">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline - White */}
                <section className="section-padding section-light">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-blue">
                                Our <span className="text-dark-blue">Journey</span>
                            </h2>
                            <p className="text-dark-blue/70">
                                Key milestones in our growth story
                            </p>
                        </motion.div>

                        <div className="max-w-4xl mx-auto">
                            <div className="relative">
                                {/* Timeline Line */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-dark-blue/20" />

                                {milestones.map((milestone, index) => (
                                    <motion.div
                                        key={milestone.year}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`relative flex items-center gap-8 mb-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                                            }`}
                                    >
                                        <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                                            <div className="card-premium p-6 inline-block">
                                                <div className="text-gold font-bold text-xl mb-1">{milestone.year}</div>
                                                <div className="font-display font-semibold text-white">{milestone.title}</div>
                                                <div className="text-sm text-white/70">{milestone.description}</div>
                                            </div>
                                        </div>

                                        <div className="w-4 h-4 rounded-full bg-dark-blue border-4 border-white z-10" />

                                        <div className="flex-1" />
                                    </motion.div>
                                ))}
                            </div>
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
