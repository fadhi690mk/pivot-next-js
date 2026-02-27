import { motion } from "framer-motion";
import Link from "next/link";
import { Calculator, MessageCircle, Phone, ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-padding section-dark relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, hsl(43, 80%, 55%) 0%, transparent 60%)" }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 30, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            Limited Time Offer: 20% Off All Services
          </motion.div>

          <h2 id="cta-heading" className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-white">
            Ready to Start Your
            <br />
            <span className="text-gradient-gold">Business Journey?</span>
          </h2>

          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Get a free consultation from our experts. Calculate your costs, understand the process, and start your
            business in UAE with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link href="/calculator">
              <motion.button
                className="btn-gold rounded-xl text-lg flex flex-row"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calculator className="h-5 w-5 mr-2" />
                Calculate Your Cost
                <ArrowRight className="h-5 w-5 ml-2" />
              </motion.button>
            </Link>

            <a href="https://wa.me/971586323869?text=Hello%2C%20I%20am%20ready%20to%20start%20my%20business%20journey.%20Please%20help%20me%20get%20started." target="_blank" rel="noopener noreferrer">
              <motion.button
                className="flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-semibold rounded-xl text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </motion.button>
            </a>

            <a href="tel:+971586323869">
              <motion.button
                className="flex items-center gap-2 px-8 py-4 border-2 border-gold text-gold font-semibold rounded-xl text-lg hover:bg-gold/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="h-5 w-5" />
                Call Now
              </motion.button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/70">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">Free Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">Expert Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">Fast Processing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
