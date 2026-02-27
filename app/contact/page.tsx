"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Facebook, Instagram, Linkedin } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { servicesData } from "@/data/servicesData";
import { publicFetch } from "@/lib/api";

export default function ContactPage() {
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        subService: "",
        message: "",
    });

    const selectedServiceData = useMemo(() => {
        return servicesData.find(s => s.slug === formData.service);
    }, [formData.service]);

    const serviceTitle = formData.service ? (servicesData.find(s => s.slug === formData.service)?.title ?? formData.service) : "";
    const subServiceTitle = formData.subService && selectedServiceData
        ? (selectedServiceData.subServices.find(s => s.id === formData.subService)?.title ?? formData.subService)
        : null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await publicFetch("/api/public/leads/", {
                method: "POST",
                body: JSON.stringify({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    phone: formData.phone.trim(),
                    company: "",
                    source: "contact_form",
                    service_id: null,
                    service_interest: serviceTitle || "—",
                    sub_service: subServiceTitle || null,
                    jurisdiction: null,
                    estimated_value: 0,
                    message: formData.message.trim() || undefined,
                }),
            });
            setFormData({ name: "", email: "", phone: "", service: "", subService: "", message: "" });
            alert("Message sent! We will get back to you soon.");
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to send message.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24">
                <div className="container mx-auto px-4 section-dark pt-8">
                    <Breadcrumbs items={[{ label: "Contact" }]} />
                </div>

                {/* Main Section - Dark Blue */}
                <section className="section-padding section-dark">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center max-w-3xl mx-auto mb-16"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                                Contact Us
                            </span>
                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                                Get in <span className="text-gradient-gold">Touch</span>
                            </h1>
                            <p className="text-white/70 text-lg">
                                Ready to start your business in UAE? Our team is here to help you every step of the way.
                            </p>
                        </motion.div>

                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Contact Info */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="lg:col-span-1 space-y-6"
                            >
                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <Phone className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">Phone</h3>
                                            <a href="tel:+971586323869" className="text-white/70 hover:text-gold transition-colors block">
                                                +971 58 632 3869
                                            </a>
                                            <a href="tel:+971586616139" className="text-white/70 hover:text-gold transition-colors block">
                                                +971 58 661 6139
                                            </a>
                                            <a href="tel:+971564610828" className="text-white/70 hover:text-gold transition-colors block">
                                                +971 56 461 0828
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <MessageCircle className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">WhatsApp</h3>
                                            <a
                                                href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20to%20get%20in%20touch%20regarding%20your%20business%20services."
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white/70 hover:text-gold transition-colors"
                                            >
                                                Chat with us
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <Mail className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">Email</h3>
                                            <a href="mailto:info@alawamer.com" className="text-white/70 hover:text-gold transition-colors">
                                                info@alawamer.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">Address</h3>
                                            <p className="text-white/70">
                                                Dubai, United Arab Emirates
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <Clock className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">Working Hours</h3>
                                            <p className="text-white/70 text-sm">
                                                Mon - Fri: 9:00 AM - 6:00 PM<br />
                                                Sat: 9:00 AM - 1:00 PM<br />
                                                Sun: Closed
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-premium p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                                            <Instagram className="h-6 w-6 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1 text-white">Follow Us</h3>
                                            <div className="flex items-center gap-3 mt-2">
                                                <a href="https://www.facebook.com/profile.php?id=61558143537932" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:text-gold hover:bg-gold/10 transition-colors">
                                                    <Facebook className="h-5 w-5" />
                                                </a>
                                                <a href="https://www.instagram.com/al_aw_amer/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:text-gold hover:bg-gold/10 transition-colors">
                                                    <Instagram className="h-5 w-5" />
                                                </a>
                                                <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_google-one-tap-submit" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:text-gold hover:bg-gold/10 transition-colors">
                                                    <Linkedin className="h-5 w-5" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="lg:col-span-2"
                            >
                                <div className="card-premium p-8">
                                    <h2 className="text-2xl font-display font-bold mb-6 text-white">Send us a Message</h2>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <Label className="text-sm font-medium mb-2 block text-white">Full Name *</Label>
                                                <input
                                                    type="text"
                                                    placeholder="Your name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="flex h-10 w-full bg-white/10 px-3 py-2 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 md:text-sm"
                                                    style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-sm font-medium mb-2 block text-white">Email Address *</Label>
                                                <input
                                                    type="email"
                                                    placeholder="your@email.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="flex h-10 w-full bg-white/10 px-3 py-2 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 md:text-sm"
                                                    style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <Label className="text-sm font-medium mb-2 block text-white">Phone Number</Label>
                                                <input
                                                    type="tel"
                                                    placeholder="+971 XX XXX XXXX"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="flex h-10 w-full bg-white/10 px-3 py-2 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 md:text-sm"
                                                    style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-sm font-medium mb-2 block text-white">Service *</Label>
                                                <Select
                                                    value={formData.service}
                                                    onValueChange={(value) => setFormData({ ...formData, service: value, subService: "" })}
                                                    required
                                                >
                                                    <SelectTrigger
                                                        className="bg-white/10 text-white [&>span]:text-white/50 [&[data-state=open]>span]:text-white data-[placeholder]:text-white/50 h-10 w-full px-3 py-2"
                                                        style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                                    >
                                                        <SelectValue placeholder="Select a service" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {servicesData.map((service) => (
                                                            <SelectItem key={service.slug} value={service.slug}>
                                                                {service.title}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        <div>
                                            <Label className="text-sm font-medium mb-2 block text-white">Sub Service</Label>
                                            <Select
                                                value={formData.subService}
                                                onValueChange={(value) => setFormData({ ...formData, subService: value })}
                                                disabled={!selectedServiceData?.subServices?.length}
                                            >
<SelectTrigger
                                                className="bg-white/10 text-white [&>span]:text-white/50 [&[data-state=open]>span]:text-white data-[placeholder]:text-white/50 disabled:opacity-40 h-10 w-full px-3 py-2"
                                                style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                            >
                                                <SelectValue placeholder={selectedServiceData ? "Select a sub-service" : "Select a service first"} />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {selectedServiceData?.subServices?.map((sub) => (
                                                        <SelectItem key={sub.id} value={sub.id}>
                                                            {sub.title}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div>
                                            <Label className="text-sm font-medium mb-2 block text-white">Message *</Label>
                                            <textarea
                                                placeholder="Tell us about your requirements..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="w-full p-4 bg-white/10 text-white placeholder:text-white/50 min-h-[150px] resize-none focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                                                style={{ borderRadius: "0.375rem", border: "2px solid rgba(255,255,255,0.3)" }}
                                                required
                                            />
                                        </div>

                                        <Button type="submit" className="btn-gold w-full md:w-auto" disabled={submitting}>
                                            {!submitting && <Send className="h-4 w-4 mr-2" />}
                                            {submitting ? "Sending..." : "Send Message"}
                                        </Button>
                                    </form>
                                </div>
                            </motion.div>
                        </div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 rounded-2xl overflow-hidden border border-white/10"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.7!2d55.3828862!3d25.2656205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE1JzU2LjIiTiA1NcKwMjInNTguNCJF!5e0!3m2!1sen!2sae!4v1600000000000!5m2!1sen!2sae"
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Al Awamer Al Sareeah Location"
                            />
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
            <FloatingButtons />
            <AIChatBox />
        </div>
    );
}
