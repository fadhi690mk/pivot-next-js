import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Send, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ChatLeadFormProps {
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
}

export function ChatLeadForm({ onSubmit }: ChatLeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitting(false);
      onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-secondary">
        <User className="h-4 w-4 text-primary" />
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-none bg-secondary p-3">
        <p className="text-sm mb-3 font-medium">
          Before we continue, could you share your details so we can assist you better?
        </p>
        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <div className="relative">
              <User className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-8 h-9 text-xs bg-background/50"
              />
            </div>
            {errors.name && <p className="text-[10px] text-destructive mt-0.5">{errors.name}</p>}
          </div>
          <div>
            <div className="relative">
              <Mail className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-8 h-9 text-xs bg-background/50"
              />
            </div>
            {errors.email && <p className="text-[10px] text-destructive mt-0.5">{errors.email}</p>}
          </div>
          <div>
            <div className="relative">
              <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-8 h-9 text-xs bg-background/50"
              />
            </div>
            {errors.phone && <p className="text-[10px] text-destructive mt-0.5">{errors.phone}</p>}
          </div>
          <Button type="submit" size="sm" className="w-full btn-gold text-xs h-8 gap-1.5" disabled={submitting}>
            {submitting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Send className="h-3 w-3" />}
            {submitting ? "Submitting..." : "Continue Chat"}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
