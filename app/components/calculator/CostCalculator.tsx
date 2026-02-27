import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Building2, Globe2, Anchor, Users, FileText, CreditCard, ArrowRight, ArrowLeft, MessageCircle, Phone, Check, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { publicFetch } from "@/lib/api";

const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z.string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z.string()
    .trim()
    .min(7, "Phone number must be at least 7 digits")
    .max(20, "Phone number must be less than 20 characters")
    .regex(/^[+]?[\d\s()-]+$/, "Please enter a valid phone number"),
});

const DEFAULT_ACTIVITIES = [
  { id: "trading", label: "General Trading", icon: "📦" },
  { id: "consulting", label: "Consulting", icon: "💼" },
  { id: "technology", label: "IT/Technology", icon: "💻" },
  { id: "ecommerce", label: "E-commerce", icon: "🛒" },
  { id: "manufacturing", label: "Manufacturing", icon: "🏭" },
  { id: "realestate", label: "Real Estate", icon: "🏢" },
  { id: "food", label: "Food & Beverage", icon: "🍽️" },
  { id: "health", label: "Healthcare", icon: "🏥" },
];

const JURISDICTION_ICONS: Record<string, typeof Building2> = {
  mainland: Building2,
  freezone: Globe2,
  offshore: Anchor,
};

const DEFAULT_JURISDICTIONS = [
  { id: "mainland", label: "Mainland", description: "Trade freely across UAE", base_price: 15000 },
  { id: "freezone", label: "Freezone", description: "100% ownership & tax benefits", base_price: 12000 },
  { id: "offshore", label: "Offshore", description: "International operations", base_price: 8000 },
];

const PHONE_NUMBER = "+971XXXXXXXX";

function parsePrice(value: string | undefined): number {
  if (value == null || value === "") return 0;
  const cleaned = String(value).replace(/[^\d.]/g, "");
  return Math.max(0, parseFloat(cleaned) || 0);
}

type ActivityItem = { id: string; label: string; icon?: string | null };
type JurisdictionItem = { id: string; label: string; description?: string | null; base_price: number; basePrice?: number };
type CmsServiceItem = { id: string; title: string; slug: string; starting_price?: string };
type CmsSubServiceItem = { id: string; title: string; slug: string; starting_price?: string };

export function CostCalculator() {
  const [businessActivities, setBusinessActivities] = useState<ActivityItem[]>(DEFAULT_ACTIVITIES);
  const [jurisdictions, setJurisdictions] = useState<(JurisdictionItem & { icon?: typeof Building2 })[]>(() =>
    DEFAULT_JURISDICTIONS.map((j) => ({ ...j, icon: JURISDICTION_ICONS[j.id] ?? Building2 }))
  );
  const [cmsServices, setCmsServices] = useState<CmsServiceItem[]>([]);
  const [subServices, setSubServices] = useState<CmsSubServiceItem[]>([]);
  const [loadingSubServices, setLoadingSubServices] = useState(false);

  useEffect(() => {
    publicFetch<{ activities?: ActivityItem[]; jurisdictions?: JurisdictionItem[] }>("/api/config/calculator/")
      .then((data) => {
        if (Array.isArray(data.activities) && data.activities.length > 0) {
          setBusinessActivities(data.activities.map((a) => ({ id: a.id, label: a.label, icon: a.icon ?? "📦" })));
        }
        if (Array.isArray(data.jurisdictions) && data.jurisdictions.length > 0) {
          setJurisdictions(
            data.jurisdictions.map((j) => ({ ...j, icon: JURISDICTION_ICONS[j.id] ?? Building2 }))
          );
        }
      })
      .catch(() => { /* keep defaults */ });
  }, []);

  useEffect(() => {
    publicFetch<{ results?: CmsServiceItem[] }>("/api/cms/services/")
      .then((data) => {
        if (Array.isArray(data.results) && data.results.length > 0) {
          setCmsServices(data.results.map((s) => ({ id: String(s.id), title: s.title ?? "", slug: s.slug ?? "", starting_price: s.starting_price })));
        }
      })
      .catch(() => {});
  }, []);

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    activity: "",
    jurisdiction: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceId: "",
    serviceSlug: "",
    serviceTitle: "",
    subServiceSlug: "",
    subServiceTitle: "",
    subServicePrice: 0,
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; phone?: boolean }>({});
  const [leadId, setLeadId] = useState<string | null>(null);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const steps = [
    { title: "Business Type", icon: FileText },
    { title: "Jurisdiction", icon: Building2 },
    { title: "", icon: Users }, // Step kept in flow; label hidden so lead doesn't feel we're collecting data
    { title: "Service", icon: CreditCard },
    { title: "Quote", icon: MessageCircle },
  ];

  const selectedService = cmsServices.find((s) => s.slug === formData.serviceSlug);

  useEffect(() => {
    if (!formData.serviceSlug) {
      setSubServices([]);
      setFormData((prev) => ({ ...prev, subServiceSlug: "", subServiceTitle: "", subServicePrice: 0 }));
      return;
    }
    setLoadingSubServices(true);
    publicFetch<CmsSubServiceItem[]>(`/api/cms/services/${encodeURIComponent(formData.serviceSlug)}/sub-services/`)
      .then((list) => {
        const arr = Array.isArray(list) ? list : [];
        setSubServices(arr.map((s) => ({ id: String(s.id), title: s.title ?? "", slug: s.slug ?? "", starting_price: s.starting_price })));
        setFormData((prev) => ({ ...prev, subServiceSlug: "", subServiceTitle: "", subServicePrice: 0 }));
      })
      .catch(() => setSubServices([]))
      .finally(() => setLoadingSubServices(false));
  }, [formData.serviceSlug]);

  const calculateTotal = () => {
    let total = 0;
    const jur = jurisdictions.find((j) => j.id === formData.jurisdiction);
    if (jur) total += jur.basePrice ?? jur.base_price ?? 0;
    if (formData.subServicePrice > 0) {
      total += formData.subServicePrice;
    } else if (selectedService?.starting_price) {
      total += parsePrice(selectedService.starting_price);
    }
    return total;
  };

  const validateField = (field: "name" | "email" | "phone", value: string) => {
    try {
      contactSchema.shape[field].parse(value);
      return undefined;
    } catch (error) {
      if (error instanceof z.ZodError) return error.issues[0]?.message;
      return "Invalid input";
    }
  };

  const validateContactDetails = () => {
    const result = contactSchema.safeParse({ name: formData.name, email: formData.email, phone: formData.phone });
    if (!result.success) {
      const newErrors: typeof errors = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof typeof errors;
        if (!newErrors[field]) newErrors[field] = err.message;
      });
      setErrors(newErrors);
      setTouched({ name: true, email: true, phone: true });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleFieldChange = (field: "name" | "email" | "phone", value: string) => {
    setFormData({ ...formData, [field]: value });
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleFieldBlur = (field: "name" | "email" | "phone") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  };

  const handleNext = async () => {
    if (step === 2 && !validateContactDetails()) return;
    if (step === 2) {
      setLeadError(null);
      setLeadSubmitting(true);
      try {
        const res = await publicFetch<{ id: string }>("/api/public/leads/", {
          method: "POST",
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            company: formData.company.trim() || undefined,
            source: "calculator",
            service_id: null,
            service_interest: "—",
            sub_service: null,
            jurisdiction: formData.jurisdiction || null,
            estimated_value: 0,
          }),
        });
        setLeadId(res.id);
        setStep(3);
      } catch (e) {
        setLeadError(e instanceof Error ? e.message : "Failed to save. Please try again.");
      } finally {
        setLeadSubmitting(false);
      }
      return;
    }
    if (step === 3) {
      setLeadError(null);
      setLeadSubmitting(true);
      const total = calculateTotal();
      try {
        if (leadId) {
          await publicFetch(`/api/public/leads/${encodeURIComponent(leadId)}/`, {
            method: "PATCH",
            body: JSON.stringify({
              service_id: formData.serviceId || null,
              service_interest: formData.serviceTitle || "—",
              sub_service: formData.subServiceTitle || null,
              jurisdiction: formData.jurisdiction || null,
              estimated_value: total,
            }),
          });
        } else {
          await publicFetch("/api/public/leads/", {
            method: "POST",
            body: JSON.stringify({
              name: formData.name.trim(),
              email: formData.email.trim(),
              phone: formData.phone.trim(),
              company: formData.company.trim() || undefined,
              source: "calculator",
              service_id: formData.serviceId || null,
              service_interest: formData.serviceTitle || "—",
              sub_service: formData.subServiceTitle || null,
              jurisdiction: formData.jurisdiction || null,
              estimated_value: total,
            }),
          });
        }
        setLeadSubmitted(true);
        setStep(4);
      } catch (e) {
        setLeadError(e instanceof Error ? e.message : "Failed to update quote. Please try again.");
      } finally {
        setLeadSubmitting(false);
      }
      return;
    }
    if (step < steps.length - 1) setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (step > 0) setStep((prev) => prev - 1);
  };

  const isNextDisabled = () => {
    if (step === 0 && !formData.activity) return true;
    if (step === 1 && !formData.jurisdiction) return true;
    if (step === 2 && (!formData.name || !formData.email || !formData.phone)) return true;
    if (step === 3 && !formData.serviceSlug) return true;
    if (step === 3 && subServices.length > 0 && !formData.subServiceSlug) return true;
    return false;
  };

  const getWhatsAppMessage = () => {
    const activity = businessActivities.find((a) => a.id === formData.activity)?.label || formData.activity;
    const jurisdiction = jurisdictions.find((j) => j.id === formData.jurisdiction)?.label || formData.jurisdiction;
    const serviceLine = formData.subServiceTitle ? `${formData.serviceTitle} – ${formData.subServiceTitle}` : formData.serviceTitle || "—";
    return encodeURIComponent(
      `Hi, I'm ${formData.name}.\n\n` +
      `I used the cost calculator:\n` +
      `• Business Activity: ${activity}\n` +
      `• Jurisdiction: ${jurisdiction}\n` +
      `• Service: ${serviceLine}\n\n` +
      `Estimated Cost: AED ${calculateTotal().toLocaleString()}\n\n` +
      `Contact: ${formData.phone}, ${formData.email}`
    );
  };

  const jurBase = jurisdictions.find((j) => j.id === formData.jurisdiction);
  const jurAmount = jurBase ? (jurBase.basePrice ?? jurBase.base_price ?? 0) : 0;
  const serviceAmount = formData.subServicePrice > 0 ? formData.subServicePrice : (selectedService ? parsePrice(selectedService.starting_price) : 0);

  return (
    <div className="card-premium p-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-8 gap-1">
        {steps.map((s, index) => (
          <div
            key={index}
            className={`flex flex-col items-center ${index <= step ? "text-primary" : "text-muted-foreground"} ${s.title === "" ? "invisible w-0 min-w-0 flex-none overflow-hidden" : "flex-1 min-w-0"}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 shrink-0 ${index <= step ? "bg-primary/20" : "bg-secondary"}`}>
              {index < step ? <Check className="h-5 w-5" /> : s.title === "" ? null : <s.icon className="h-5 w-5" />}
            </div>
            <span className="text-xs font-medium hidden sm:block">{s.title}</span>
          </div>
        ))}
      </div>

      <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="min-h-[300px]">
        {step === 0 && (
          <div>
            <h3 className="text-xl font-bold mb-2">Select Your Business Activity</h3>
            <p className="text-muted-foreground text-sm mb-6">Choose the main activity of your business</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {businessActivities.map((activity) => (
                <button
                  key={activity.id}
                  onClick={() => setFormData({ ...formData, activity: activity.id })}
                  className={`p-4 rounded-lg border text-center transition-all ${formData.activity === activity.id ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}
                >
                  <div className="text-2xl mb-2">{activity.icon ?? "📦"}</div>
                  <div className="text-sm font-medium">{activity.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h3 className="text-xl font-bold mb-2">Choose Your Jurisdiction</h3>
            <p className="text-muted-foreground text-sm mb-6">Where would you like to register your company?</p>
            <div className="space-y-4">
              {jurisdictions.map((jur) => {
                const JurIcon = jur.icon ?? Building2;
                return (
                  <button
                    key={jur.id}
                    onClick={() => setFormData({ ...formData, jurisdiction: jur.id })}
                    className={`w-full p-6 rounded-lg border flex items-center gap-4 transition-all ${formData.jurisdiction === jur.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <JurIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">{jur.label}</div>
                      <div className="text-sm text-muted-foreground">{jur.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-primary font-bold">AED {(jur.basePrice ?? jur.base_price).toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Starting from</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-xl font-bold mb-2">Your Contact Details</h3>
            <p className="text-muted-foreground text-sm mb-6">We'll use this to send you the quote and add you as a lead</p>
            <div className="space-y-3">
              <div>
                <Label className="text-sm font-medium mb-1 block">Full Name *</Label>
                <Input
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  onBlur={() => handleFieldBlur("name")}
                  className={`h-9 w-full rounded-lg border border-border bg-secondary/50 px-3 text-sm ${errors.name && touched.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                />
                {errors.name && touched.name && <p className="text-destructive text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.name}</p>}
              </div>
              <div>
                <Label className="text-sm font-medium mb-1 block">Email *</Label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={() => handleFieldBlur("email")}
                  className={`h-9 w-full rounded-lg border border-border bg-secondary/50 px-3 text-sm ${errors.email && touched.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                />
                {errors.email && touched.email && <p className="text-destructive text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.email}</p>}
              </div>
              <div>
                <Label className="text-sm font-medium mb-1 block">Phone Number *</Label>
                <Input
                  type="tel"
                  placeholder="+971 50 123 4567"
                  value={formData.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  onBlur={() => handleFieldBlur("phone")}
                  className={`h-9 w-full rounded-lg border border-border bg-secondary/50 px-3 text-sm ${errors.phone && touched.phone ? "border-destructive focus-visible:ring-destructive" : ""}`}
                />
                {errors.phone && touched.phone && <p className="text-destructive text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.phone}</p>}
              </div>
              <div>
                <Label className="text-sm font-medium mb-1 block">Company (optional)</Label>
                <Input type="text" placeholder="Company name" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="h-9 w-full rounded-lg border border-border bg-secondary/50 px-3 text-sm" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-xl font-bold mb-2">Select Service & Sub-Service</h3>
            <p className="text-muted-foreground text-sm mb-6">Choose from our existing services</p>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium mb-2 block text-white">Service *</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cmsServices.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, serviceId: s.id, serviceSlug: s.slug, serviceTitle: s.title })}
                      className={`p-4 rounded-lg border text-left transition-all ${formData.serviceSlug === s.slug ? "border-primary bg-primary/10 text-white" : "border-white/30 hover:border-primary/50 text-white"}`}
                    >
                      <div className="font-medium">{s.title}</div>
                      {s.starting_price && <div className="text-xs text-white/70 mt-0.5">From {s.starting_price}</div>}
                    </button>
                  ))}
                </div>
                {cmsServices.length === 0 && <p className="text-sm text-white/70">No services available.</p>}
              </div>
              {formData.serviceSlug && (
                <div>
                  <Label className="text-sm font-medium mb-2 block text-white">Sub-Service {subServices.length > 0 ? "*" : "(optional)"}</Label>
                  {loadingSubServices ? (
                    <div className="flex items-center gap-2 text-white/70 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
                  ) : subServices.length > 0 ? (
                    <div className="space-y-2">
                      {subServices.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, subServiceSlug: sub.slug, subServiceTitle: sub.title, subServicePrice: parsePrice(sub.starting_price) })}
                          className={`w-full p-4 rounded-lg border flex items-center justify-between transition-all text-white ${formData.subServiceSlug === sub.slug ? "border-primary bg-primary/10" : "border-white/30 hover:border-primary/50"}`}
                        >
                          <span className="font-medium">{sub.title}</span>
                          {sub.starting_price && <span className="text-primary font-semibold">{sub.starting_price}</span>}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-white/70">No sub-services. Quote will use service starting price.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-xl font-bold mb-2">Your Estimated Cost</h3>
            <p className="text-muted-foreground text-sm mb-6">Here's your personalized quote, {formData.name}.</p>

            <div className="p-6 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 mb-6">
              <div className="text-center mb-4">
                <div className="text-sm text-muted-foreground mb-1">Estimated Total</div>
                <div className="text-4xl font-display font-bold text-primary">AED {calculateTotal().toLocaleString()}</div>
                <div className="text-xs text-muted-foreground mt-1">*Final price may vary</div>
              </div>
              <div className="space-y-2 text-sm border-t border-border/50 pt-4">
                <div className="flex justify-between">
                  <span>Jurisdiction ({formData.jurisdiction})</span>
                  <span>AED {jurAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>{formData.subServiceTitle || formData.serviceTitle || "Service"}</span>
                  <span>AED {serviceAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {leadError && <p className="text-destructive text-sm mb-3">{leadError}</p>}
            <p className="text-green-700 text-sm font-medium mb-4">Your quote has been saved. We'll reach out soon.</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href={`https://wa.me/${PHONE_NUMBER.replace(/[^0-9]/g, "")}?text=${getWhatsAppMessage()}`} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full bg-[#25D366] hover:bg-[#22c55e] text-white"><MessageCircle className="h-4 w-4 mr-2" /> Chat on WhatsApp</Button>
              </a>
              <a href={`tel:${PHONE_NUMBER}`} className="flex-1">
                <Button className="w-full btn-gold"><Phone className="h-4 w-4 mr-2" /> Call Us Now</Button>
              </a>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-4">Our team will reach out within 24 hours</p>
          </div>
        )}
      </motion.div>

      <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
        <Button variant="outline" onClick={handlePrev} disabled={step === 0} className="border-border">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        {step < steps.length - 1 && (
          <Button className="btn-gold" onClick={handleNext} disabled={isNextDisabled() || leadSubmitting}>
            {leadSubmitting ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving…</>
            ) : (
              <>Next Step <ArrowRight className="h-4 w-4 ml-2" /></>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
