import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, FileText, Building2, Newspaper, Users, ArrowRight, Megaphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { getSuggestions, type SearchItem } from "@/lib/searchData";
import { fetchGlobalSearch, buildSearchHref } from "@/lib/api";

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Display item: either local SearchItem or API result mapped to same shape */
type DisplayItem = Pick<SearchItem, "id" | "title" | "description" | "type" | "href"> & { price?: string };

const SEARCH_TYPES = ["page", "service", "subcategory", "blog", "team", "news"] as const;
type SearchTypeDisplay = (typeof SEARCH_TYPES)[number];

const typeIcons: Record<SearchTypeDisplay, typeof FileText> = {
  page: FileText,
  service: Building2,
  subcategory: Building2,
  blog: Newspaper,
  team: Users,
  news: Megaphone,
};

const typeLabels: Record<SearchTypeDisplay, string> = {
  page: "Page",
  service: "Service",
  subcategory: "Service",
  blog: "Blog",
  team: "Team",
  news: "News",
};

function mapApiTypeToDisplay(apiType: string): SearchTypeDisplay {
  if (apiType === "subservice") return "subcategory";
  if (SEARCH_TYPES.includes(apiType as SearchTypeDisplay)) return apiType as SearchTypeDisplay;
  return "page";
}

export function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DisplayItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setResults(getSuggestions() as DisplayItem[]);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Search: API when query >= 2 chars, else suggestions
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(getSuggestions() as DisplayItem[]);
      setSelectedIndex(0);
      return;
    }
    if (trimmed.length < 2) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setLoading(true);
    debounceRef.current = setTimeout(() => {
      fetchGlobalSearch(trimmed)
        .then(({ results: apiResults }) => {
          const items: DisplayItem[] = apiResults.map((r) => ({
            id: `${r.type}-${r.slug}`,
            title: r.title,
            description: "",
            type: mapApiTypeToDisplay(r.type),
            href: buildSearchHref(r.root_path, r.slug),
          }));
          setResults(items);
          setSelectedIndex(0);
        })
        .catch(() => setResults([]))
        .finally(() => {
          setLoading(false);
          debounceRef.current = null;
        });
    }, 200);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        router.push(results[selectedIndex].href);
        onClose();
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [results, selectedIndex, router, onClose]
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-32"
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Search Modal */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl mx-4 card-premium overflow-hidden"
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 p-4 border-b border-border">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages, services, blog posts..."
              className="flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
              aria-label="Search"
              aria-autocomplete="list"
              aria-controls="search-results"
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-secondary/50 transition-colors focus-ring"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Results */}
          <div
            id="search-results"
            className="max-h-96 overflow-y-auto p-2"
            role="listbox"
            aria-label="Search results"
          >
            {loading && (
              <div className="p-6 text-center text-muted-foreground text-sm">
                Searching...
              </div>
            )}
            {!loading && results.length === 0 && query.trim() && (
              <div className="p-8 text-center text-muted-foreground">
                {query.trim().length < 2
                  ? "Type at least 2 characters to search"
                  : `No results found for "${query}"`}
              </div>
            )}

            {!query && (
              <div className="px-3 py-2 text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Suggestions
              </div>
            )}

            {!loading && results.map((item, index) => {
              const Icon = typeIcons[item.type as SearchTypeDisplay] ?? FileText;
              const isSelected = index === selectedIndex;

              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center gap-4 p-3 rounded-lg text-left transition-colors ${
                    isSelected ? "bg-primary/10" : "hover:bg-secondary/50"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isSelected ? "bg-primary/20" : "bg-secondary"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium truncate ${isSelected ? "text-primary" : ""}`}>
                        {item.title}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {typeLabels[item.type as SearchTypeDisplay]}
                      </span>
                      {item.price && (
                        <span className="text-xs text-primary font-medium">{item.price}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.description}</p>
                  </div>
                  {isSelected && <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />}
                </motion.button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-border text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-secondary font-mono">↑</kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-secondary font-mono">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-secondary font-mono">↵</kbd>
                to select
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-secondary font-mono">esc</kbd>
              to close
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Search trigger button component
export function SearchTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/50 bg-secondary/30 hover:bg-secondary/50 transition-colors text-muted-foreground focus-ring"
      aria-label="Open search (Press / to open)"
    >
      <Search className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline text-sm">Search...</span>
      <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-secondary text-xs font-mono">
        /
      </kbd>
    </button>
  );
}
