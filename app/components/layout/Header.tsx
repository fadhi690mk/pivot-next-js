"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
// Logo from public/assets (add logo.webp to public/assets/)
const logo = "/assets/logo.webp";
import { Button } from "@/components/ui/button";
import { GlobalSearch, SearchTrigger } from "@/components/search/GlobalSearch";
import { useGlobalSearch } from "@/hooks/useGlobalSearch";

interface NavItem {
  name: string;
  href?: string;
  children?: { name: string; href: string }[];
}

const navLinks: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About",
    children: [
      { name: "About Us", href: "/about" },
      { name: "Team", href: "/team" },
    ]
  },
  { name: "Services", href: "/services" },
  { name: "Formation", href: "/company-formation" },
  { name: "Calculator", href: "/calculator" },
  {
    name: "Articles",
    children: [
      { name: "Blog", href: "/blog" },
      { name: "News", href: "/news" },
    ]
  },
  { name: "Contact", href: "/contact" },
];

function DropdownMenu({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`flex items-center gap-1 text-sm font-medium transition-colors focus-ring rounded-xl whitespace-nowrap ${isActive ? "text-primary" : "text-[hsl(220_60%_15%)] hover:text-[hsl(220_60%_25%)]"
          }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {item.name}
        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 min-w-[140px] bg-white border border-[hsl(220_20%_90%)] rounded-lg shadow-lg py-2 z-50"
          >
            {item.children?.map((child) => (
              <Link
                key={child.name}
                href={child.href}
                className="block px-4 py-2 text-sm text-[hsl(220_60%_15%/0.8)] hover:text-[hsl(220_60%_15%)] hover:bg-[hsl(220_60%_15%/0.05)] transition-colors"
              >
                {child.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const { isOpen: isSearchOpen, open: openSearch, close: closeSearch } = useGlobalSearch();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setExpandedMobileMenu(null);
  }, [pathname]);

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.href) return pathname === item.href;
    if (item.children) return item.children.some(child => pathname === child.href);
    return false;
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${isScrolled ? "py-3 shadow-sm" : "py-5"
          }`}
        role="banner"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3" aria-label="Al Awamer Al Sareeah - Home">
              <Image
                src={logo}
                alt="Al Awamer Al Sareeah"
                width={200}
                height={64}
                className={`transition-all duration-300 rounded-sm ${isScrolled ? "h-12 w-auto" : "h-16 w-auto"
                  }`}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-6" role="navigation" aria-label="Main navigation">
              {navLinks.map((link) => (
                link.children ? (
                  <DropdownMenu key={link.name} item={link} isActive={isNavItemActive(link)} />
                ) : (
                  <Link
                    key={link.name}
                    href={link.href!}
                    className={`link-underline text-sm font-medium transition-colors focus-ring rounded whitespace-nowrap ${pathname === link.href
                        ? "text-primary"
                        : "text-[hsl(220_60%_15%)] hover:text-[hsl(220_60%_25%)]"
                      }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden xl:flex items-center gap-2">
              {/* Search Trigger */}
              <SearchTrigger onClick={openSearch} />

              <a href="tel:+971586323869">
                <Button
                  size="sm"
                  className="rounded-xl bg-[hsl(220_60%_15%)] text-white hover:bg-[hsl(220_60%_20%)] focus-ring text-xs px-3"
                  aria-label="Call us now"
                >
                  <Phone className="h-4 w-4 mr-1 text-white" aria-hidden="true" />
                  Call
                </Button>
              </a>

              <a
                href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20business%20services."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="rounded-xl bg-[hsl(220_60%_15%)] text-white hover:bg-[hsl(220_60%_20%)] text-xs px-4 py-2 focus-ring" aria-label="Chat on WhatsApp">
                  <MessageCircle className="h-4 w-4 mr-1" aria-hidden="true" />
                  WhatsApp
                </Button>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 xl:hidden">
              <SearchTrigger onClick={openSearch} />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[hsl(220_60%_15%)] focus-ring rounded-xl"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Header Divider */}
      <div className="fixed top-[var(--header-height)] left-0 right-0 z-40 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" style={{ '--header-height': isScrolled ? '60px' : '84px' } as React.CSSProperties} />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 xl:hidden pt-20"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
            <nav className="relative container mx-auto px-4 py-8 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.children ? (
                    <div>
                      <button
                        onClick={() => setExpandedMobileMenu(expandedMobileMenu === link.name ? null : link.name)}
                        className={`flex items-center justify-between w-full text-xl font-medium py-3 border-b border-border/50 focus-ring rounded ${isNavItemActive(link) ? "text-primary" : "text-foreground"
                          }`}
                      >
                        {link.name}
                        <ChevronDown className={`h-5 w-5 transition-transform ${expandedMobileMenu === link.name ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {expandedMobileMenu === link.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-4"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.name}
                                href={child.href}
                                className={`block text-lg py-2 ${pathname === child.href ? "text-primary" : "text-foreground/70"
                                  }`}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href!}
                      className={`block text-xl font-medium py-3 border-b border-border/50 focus-ring rounded ${pathname === link.href
                          ? "text-primary"
                          : "text-foreground"
                        }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col gap-3 mt-6"
              >
                <a href="tel:+971586323869" className="w-full">
                  <Button variant="outline" className="w-full rounded-xl border-primary text-primary focus-ring">
                    <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                    Call Now
                  </Button>
                </a>
                <a href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20business%20services." target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button className="btn-gold rounded-xl w-full focus-ring">
                    <MessageCircle className="h-4 w-4 mr-2" aria-hidden="true" />
                    WhatsApp
                  </Button>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Search Modal */}
      <GlobalSearch isOpen={isSearchOpen} onClose={closeSearch} />
    </>
  );
}

