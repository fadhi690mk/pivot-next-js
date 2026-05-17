"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function PivotTravelHero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/hero/hero-bg.webp')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/0" aria-hidden />

      <motion.div
        className="relative z-10 flex flex-col-reverse lg:flex-row items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="w-full lg:w-1/2 p-2 sm:p-4 lg:p-8">
          <motion.h1
            className="text-3xl md:text-5xl font-extrabold mb-6 text-sky-950 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
          >
            Experience Business Class,{" "}
            <span className="block text-dark-blue">Redefined</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl mb-8 text-dark-blue"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            Pivot Travels delivers seamless, luxurious journeys for corporate and
            elite travelers. Discover the next level of premium travel.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            <Link
              href="/contact"
              className="bg-dark-blue text-white px-7 py-4 rounded-lg text-lg font-semibold hover:bg-dark-blue transition inline-flex items-center justify-center shadow-lg"
            >
              Start Your Trip
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/services"
              className="border-2 border-dark-blue text-dark-blue px-7 py-4 rounded-lg text-lg font-semibold hover:bg-dark-blue hover:text-white transition inline-flex items-center justify-center shadow-lg"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center relative overflow-visible mb-10 lg:mb-0">
          <motion.img
            src="/assets/hero/plane.webp"
            alt="Flying Plane"
            className="object-contain relative z-10 max-w-[250px] sm:max-w-[400px] md:max-w-md lg:max-w-2xl"
            loading="lazy"
            initial={{ y: "100%", x: "100%", scale: 0.6 }}
            animate={{ y: "0%", x: "0%", scale: 1.15 }}
            transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
