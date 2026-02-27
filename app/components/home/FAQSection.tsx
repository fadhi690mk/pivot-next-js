import { motion } from "framer-motion";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

type FaqItem = { id: string; question: string; answer: string };

const defaultFaqs: FaqItem[] = [
  { id: "1", question: "How long does it take to set up a company in UAE?", answer: "Company formation in UAE typically takes 3-7 business days for Freezone companies and 7-14 business days for Mainland companies. With our express services, we can expedite the process significantly. Offshore companies can be set up in as little as 2-3 days." },
  { id: "2", question: "What are the costs involved in starting a business in UAE?", answer: "Costs vary depending on the type of company, location, and activities. Freezone setup starts from AED 15,000, while Mainland companies start from AED 20,000. Use our Cost Calculator for a detailed breakdown based on your specific requirements." },
  { id: "3", question: "Do I need to be physically present in UAE to start a company?", answer: "For most Freezone and Offshore companies, physical presence is not required. We can handle the entire process remotely. However, Mainland companies may require your presence for certain document signings, which can often be done at UAE embassies abroad." },
  { id: "4", question: "What is the difference between Mainland and Freezone companies?", answer: "Mainland companies can trade freely within UAE and take government contracts, while Freezone companies offer 100% foreign ownership and tax benefits but are limited to operating within their zone or internationally. Offshore companies are ideal for international invoicing and asset protection." },
  { id: "5", question: "Can foreigners own 100% of a UAE company?", answer: "Yes! Recent changes in UAE law allow 100% foreign ownership in both Freezone and most Mainland companies. Previously, Mainland companies required a local sponsor, but this requirement has been removed for most business activities." },
  { id: "6", question: "What types of visas can I get through my company?", answer: "Through your company, you can obtain investor/partner visas, employee visas, and family sponsorship visas. The number of visas depends on your office space and company type. We also assist with Golden Visa applications for investors and professionals." },
  { id: "7", question: "Do you help with bank account opening?", answer: "Absolutely! We assist with corporate bank account opening at all major UAE banks including Emirates NBD, ADCB, Mashreq, and RAK Bank. We prepare all documentation and accompany you to bank meetings to ensure a smooth process." },
  { id: "8", question: "What ongoing compliance requirements are there?", answer: "UAE companies require annual license renewal, visa renewals, and financial audits (for certain company types). We offer comprehensive PRO services to handle all government liaison work, ensuring your business remains fully compliant." },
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
            Find answers to common questions about starting and running a business in UAE.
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
            href="https://wa.me/971586323869?text=Hello%2C%20I%20have%20a%20question%20about%20your%20business%20services." 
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
