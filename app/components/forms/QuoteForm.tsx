import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface QuoteFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const steps = [
  { title: "Business Info", description: "Tell us about your business" },
  { title: "Requirements", description: "What do you need?" },
  { title: "Contact", description: "How can we reach you?" },
];

export function QuoteForm({ isOpen, onClose }: QuoteFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessType: "",
    jurisdiction: "",
    activities: [] as string[],
    visas: "",
    services: [] as string[],
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const businessTypes = [
    "Trading",
    "Consulting",
    "IT/Technology",
    "E-commerce",
    "Manufacturing",
    "Real Estate",
    "Other",
  ];

  const jurisdictions = ["Mainland", "Freezone", "Offshore", "Not Sure"];

  const serviceOptions = [
    "Company Formation",
    "Trade License",
    "Visa Processing",
    "PRO Services",
    "Bank Account",
    "Office Space",
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg card-premium p-8 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary/50 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Thank You!</h3>
            <p className="text-muted-foreground mb-6">
              We've received your request and will get back to you within 24 hours.
            </p>
            <Button className="btn-gold" onClick={onClose}>
              Close
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className={`flex-1 text-center ${
                      index <= currentStep ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <div className="text-xs font-medium">{step.title}</div>
                  </div>
                ))}
              </div>
              <div className="h-1 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Business Information</h3>
                      <p className="text-muted-foreground text-sm">Select your business type and preferred jurisdiction</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-3 block">Business Type</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {businessTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => setFormData({ ...formData, businessType: type })}
                            className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                              formData.businessType === type
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-3 block">Preferred Jurisdiction</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {jurisdictions.map((jur) => (
                          <button
                            key={jur}
                            onClick={() => setFormData({ ...formData, jurisdiction: jur })}
                            className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                              formData.jurisdiction === jur
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            {jur}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Your Requirements</h3>
                      <p className="text-muted-foreground text-sm">What services do you need?</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-3 block">Services Required</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {serviceOptions.map((service) => (
                          <button
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`p-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-2 ${
                              formData.services.includes(service)
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center ${
                                formData.services.includes(service)
                                  ? "border-primary bg-primary"
                                  : "border-muted-foreground"
                              }`}
                            >
                              {formData.services.includes(service) && (
                                <Check className="h-3 w-3 text-primary-foreground" />
                              )}
                            </div>
                            {service}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Number of Visas Needed</Label>
                      <Input
                        type="number"
                        placeholder="e.g., 3"
                        value={formData.visas}
                        onChange={(e) => setFormData({ ...formData, visas: e.target.value })}
                        className="bg-secondary/50"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Contact Details</h3>
                      <p className="text-muted-foreground text-sm">How can we reach you?</p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Full Name *</Label>
                      <Input
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-secondary/50"
                        required
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Email Address *</Label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-secondary/50"
                        required
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Phone Number *</Label>
                      <Input
                        type="tel"
                        placeholder="+971 XX XXX XXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-secondary/50"
                        required
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Additional Message</Label>
                      <textarea
                        placeholder="Tell us more about your requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 rounded-lg bg-secondary/50 border border-input min-h-[100px] resize-none"
                      />
                    </div>

                    <p className="text-xs text-muted-foreground">
                      By submitting, you agree to our privacy policy. We'll never share your data.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="border-border"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              {currentStep === steps.length - 1 ? (
                <Button
                  className="btn-gold"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.phone}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Request
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button className="btn-gold" onClick={handleNext}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
