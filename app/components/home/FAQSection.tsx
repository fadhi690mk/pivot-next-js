import { motion } from "framer-motion";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

type FaqItem = { id: string; question: string; answer: string };

const defaultFaqs: FaqItem[] = [
  {
    id: "1",
    question: "What travel services does Pivot Travels offer?",
    answer:
      "We specialize in premium business class travel, corporate travel management, VIP airport transfers, luxury hotel bookings, executive protection services, and personalized concierge support. We also offer standard travel services including economy flights, holiday packages, group travel, visa assistance, and travel insurance.",
  },
  {
    id: "2",
    question: "Do you provide VIP airport transfers in Riyadh?",
    answer:
      "Yes. Our luxury fleet includes Mercedes-Benz and BMW vehicles with professional chauffeurs. We offer meet-and-greet services, flight monitoring, luggage assistance, and transfers to King Khalid International Airport and other regional airports.",
  },
  {
    id: "3",
    question: "Can you manage corporate travel for our company?",
    answer:
      "Absolutely. We provide dedicated account management, corporate rate negotiations, travel policy compliance, expense reporting integration, and 24/7 emergency travel support for businesses across Saudi Arabia.",
  },
  {
    id: "4",
    question: "What are your business hours?",
    answer:
      "Our office is open Sunday through Thursday, 9:00 AM to 6:00 PM. Emergency travel support is available 24/7 for our corporate clients.",
  },
  {
    id: "5",
    question: "Where is your office located?",
    answer:
      "Pivot Travels is located at Suite 20, 2nd Floor, Mobco Building, Ibn Al Anbari Street, Al Amal, Riyadh, Kingdom of Saudi Arabia.",
  },
  {
    id: "6",
    question: "How do I get a quote for business class travel?",
    answer:
      "Contact us by phone at +966 55 051 8532, email info@pivot-travels.com, or WhatsApp. Our travel consultants will discuss your requirements and provide a personalized quote.",
  },
];

interface FAQSectionProps {
  apiFaqs?: FaqItem[] | null;
}

export function FAQSection({ apiFaqs = null }: FAQSectionProps) {
  const faqs = (apiFaqs && apiFaqs.length > 0) ? apiFaqs : defaultFaqs;
  return (
    <section className="section-padding section-light" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-dark-blue/10 text-dark-blue text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 id="faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-dark-blue">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-dark-blue/70 text-lg">
            Find answers to common questions about our premium travel services in Riyadh and across Saudi Arabia.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <AccordionItem 
                  value={`item-${faq.id}`} 
                  className="card-premium border-0 px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-white">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/80 pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-dark-blue/70 mb-4">
            Still have questions? We're here to help!
          </p>
          <a 
            href="https://wa.me/966550518532?text=Hello%2C%20I%20have%20a%20question%20about%20your%20business%20services." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-dark-blue rounded-xl text-gold inline-flex items-center"
          >
            Ask Us Anything
          </a>
        </motion.div>
      </div>
    </section>
  );
}
