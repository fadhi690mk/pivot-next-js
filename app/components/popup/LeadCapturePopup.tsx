import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

/**
 * Lead Capture Popup
 * - Dark theme with neon accents
 * - Triggers after user scrolls + 5 second delay
 * - Uses session storage to prevent reappearing
 * - Smooth fade + scale animation
 * - Mobile responsive
 */
export function LeadCapturePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if popup was already dismissed this session
    const dismissed = sessionStorage.getItem("leadPopupDismissed");
    if (dismissed) return;

    let timeoutId: NodeJS.Timeout | null = null;
    let hasScrolled = false;

    const handleScroll = () => {
      if (hasScrolled) return;
      
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      
      if (scrollY > 100) {
        hasScrolled = true;
        
        // Wait 5 seconds after scroll detected
        timeoutId = setTimeout(() => {
          setIsOpen(true);
        }, 5000);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("leadPopupDismissed", "true");
  };

  const handleContactClick = () => {
    handleClose();
    router.push("/contact");
  };

  const whatsappUrl = "https://wa.me/966550518532?text=Hello%2C%20I%20would%20like%20to%20speak%20with%20an%20expert.";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Popup Container - Centered with Flexbox */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              duration: 0.4, 
              ease: [0.16, 1, 0.3, 1]
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            onClick={handleClose}
          >
            <div 
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[hsl(220_60%_8%)] p-8 shadow-2xl border border-[hsl(220_60%_20%)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Neon glow effects */}
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[hsl(180_100%_50%)] opacity-20 blur-3xl" />
              <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[hsl(280_100%_60%)] opacity-15 blur-3xl" />
              <div className="absolute right-1/4 top-1/2 h-24 w-24 rounded-full bg-[hsl(45_100%_50%)] opacity-10 blur-2xl" />
              
              {/* Neon border glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[hsl(180_100%_50%)]/10 via-transparent to-[hsl(280_100%_60%)]/10" />

              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute right-4 top-4 z-20 rounded-full p-2 text-white/60 transition-all hover:bg-white/10 hover:text-white focus-ring"
                aria-label="Close popup"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Neon icon container */}
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(180_100%_50%)]/10 border border-[hsl(180_100%_50%)]/30 shadow-[0_0_20px_hsl(180_100%_50%/0.3)]">
                  <MessageCircle className="h-8 w-8 text-[hsl(180_100%_50%)]" />
                </div>

                {/* Headline with neon text effect */}
                <h2 
                  id="popup-title" 
                  className="mb-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                  style={{
                    textShadow: "0 0 30px hsl(180 100% 50% / 0.3)"
                  }}
                >
                  Meet our experts
                </h2>

                {/* Supporting text */}
                <p className="mb-8 text-white/70">
                  Get personalized guidance for your needs.
                </p>

                {/* Buttons */}
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  {/* Primary: Contact Us - Neon cyan style */}
                  <button
                    onClick={handleContactClick}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[hsl(180_100%_50%)] px-6 py-3 font-medium text-[hsl(220_60%_8%)] transition-all hover:shadow-[0_0_25px_hsl(180_100%_50%/0.5)] focus-ring"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Contact Us
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>

                  {/* Secondary: WhatsApp - Neon green style */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366] bg-[#25D366]/10 px-6 py-3 font-medium text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white hover:shadow-[0_0_20px_hsl(142_70%_45%/0.4)] focus-ring"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Animated neon line at bottom */}
              <motion.div 
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[hsl(180_100%_50%)] to-transparent"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
