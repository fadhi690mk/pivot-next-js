"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHubAuth } from "./HubAuthContext";
import {
  LayoutDashboard, Users, Kanban, Newspaper, Wrench, Settings, LogOut,
  ChevronLeft, ChevronDown, Image, Star, MessageSquare,
  Calculator, Shield, UserCog, Megaphone, History, FileText, Landmark,
  Rocket, Building2,
} from "lucide-react";
import { useState, useMemo, useEffect, useCallback } from "react";
import { toast } from "@/components/ui/sonner";

const DEPLOY_COOLDOWN_KEY = "hub_deploy_after";
const DEPLOY_COOLDOWN_SEC = 300;

function getDeployTarget(): string {
  const base = "https://api.vercel.com";
  const path = "/v1/integrations/deploy/prj_i70vpgoeAJZa9pwbwEDYqkwNkZ8c/o1MC916ins";
  return base + path;
}

interface NavItem { to: string; icon: React.ElementType; label: string; end?: boolean }
interface NavSection { label: string; items: NavItem[]; collapsible?: boolean }

const navSections: NavSection[] = [
  {
    label: "Lead Management",
    items: [
      { to: "/hub", icon: LayoutDashboard, label: "Dashboard", end: true },
      { to: "/hub/leads", icon: Users, label: "All Leads" },
      { to: "/hub/pipeline", icon: Kanban, label: "Pipeline" },
    ],
  },
  {
    label: "Finance",
    items: [
      { to: "/hub/invoices", icon: FileText, label: "Invoices & Receipts" },
    ],
  },
  {
    label: "Content Management",
    collapsible: true,
    items: [
      { to: "/hub/cms/hero", icon: Image, label: "Hero Slides" },
      { to: "/hub/cms/services", icon: Wrench, label: "Services" },
      { to: "/hub/cms/formations", icon: Building2, label: "Formation" },
      { to: "/hub/cms/blog", icon: Newspaper, label: "Blog Posts" },
      { to: "/hub/cms/news", icon: Megaphone, label: "News" },
      { to: "/hub/cms/team", icon: UserCog, label: "Team" },
      { to: "/hub/cms/clients", icon: Users, label: "Clients" },
      { to: "/hub/cms/agencies", icon: Landmark, label: "Government Agencies" },
      { to: "/hub/cms/testimonials", icon: Star, label: "Testimonials" },
      { to: "/hub/cms/faqs", icon: MessageSquare, label: "FAQs" },
    ],
  },
  {
    label: "Configuration",
    collapsible: true,
    items: [
      { to: "/hub/config/calculator", icon: Calculator, label: "Calculator" },
      { to: "/hub/config/roles", icon: Shield, label: "Roles & Permissions" },
    ],
  },
  {
    label: "System",
    items: [
      { to: "/hub/audit-log", icon: History, label: "Audit Log" },
      { to: "/hub/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export function HubSidebar() {
  const { user, menu, permissions, logout } = useHubAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "Content Management": true,
    "Configuration": true,
  });
  const [deploySecondsLeft, setDeploySecondsLeft] = useState(0);
  const [deploying, setDeploying] = useState(false);
  const pathname = usePathname();
  
  const allowedPaths = useMemo(() => {
    const paths = new Set(menu.map((m) => m.to));
    
    // Map routes to their required permissions
    const permissionMap: Record<string, string> = {
      "/hub/cms/hero": "cms.hero.view",
      "/hub/cms/services": "cms.services.view",
      "/hub/cms/formations": "cms.formations.view",
      "/hub/cms/blog": "cms.blog.view",
      "/hub/cms/news": "cms.news.view",
      "/hub/cms/team": "cms.team.view",
      "/hub/cms/clients": "cms.clients.view",
      "/hub/cms/agencies": "cms.agencies.view",
      "/hub/cms/testimonials": "cms.testimonials.view",
      "/hub/cms/faqs": "cms.faqs.view",
      "/hub/config/calculator": "config.calculator.view",
      "/hub/config/roles": "config.roles.view",
    };
    
    // Add routes if user has the corresponding permission
    Object.entries(permissionMap).forEach(([route, perm]) => {
      if (permissions.includes(perm)) {
        paths.add(route);
      }
    });
    
    return paths;
  }, [menu, permissions]);

  const toggleSection = (label: string) => {
    setExpandedSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  useEffect(() => {
    const update = () => {
      if (typeof window === "undefined") return;
      const end = window.localStorage.getItem(DEPLOY_COOLDOWN_KEY);
      const until = end ? parseInt(end, 10) : 0;
      const now = Date.now();
      if (until <= now) {
        setDeploySecondsLeft(0);
        return;
      }
      setDeploySecondsLeft(Math.ceil((until - now) / 1000));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  const handleDeploy = useCallback(async () => {
    if (deploySecondsLeft > 0 || deploying) return;
    setDeploying(true);
    try {
      const res = await fetch(getDeployTarget(), { method: "GET" });
      if (res.status === 201) {
        const until = Date.now() + DEPLOY_COOLDOWN_SEC * 1000;
        if (typeof window !== "undefined") {
          window.localStorage.setItem(DEPLOY_COOLDOWN_KEY, String(until));
        }
        setDeploySecondsLeft(DEPLOY_COOLDOWN_SEC);
        toast.success("Successful", {
          description: "Wait for 2 minutes to reflect changes.",
        });
      } else {
        const text = await res.text();
        toast.error("Deploy failed", {
          description: text || `Status ${res.status}`,
        });
      }
    } catch (err) {
      toast.error("Deploy failed", {
        description: err instanceof Error ? err.message : "Network error",
      });
    } finally {
      setDeploying(false);
    }
  }, [deploySecondsLeft, deploying]);

  return (
    <aside className={`flex flex-col bg-white border-r border-slate-200 h-screen sticky top-0 transition-all duration-200 ${collapsed ? "w-16" : "w-56"}`}>
      <div className="flex items-center justify-between px-3 h-14 border-b border-slate-100 shrink-0">
        {!collapsed && <span className="text-sm font-bold text-slate-900 truncate">Management Hub</span>}
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors" title={collapsed ? "Expand" : "Collapse"}>
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {navSections.map((section) => {
          const filteredItems = section.items.filter((item) => allowedPaths.has(item.to));
          if (filteredItems.length === 0) return null;
          const isCmsSection = section.collapsible;
          const isExpanded = !isCmsSection || expandedSections[section.label];

          return (
            <div key={section.label}>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => isCmsSection && toggleSection(section.label)}
                  className={`w-full flex items-center justify-between px-2 mb-1 ${isCmsSection ? "cursor-pointer hover:text-slate-700" : "cursor-default"}`}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{section.label}</p>
                  {isCmsSection && (
                    <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform ${isExpanded ? "" : "-rotate-90"}`} />
                  )}
                </button>
              )}
              {(isExpanded || collapsed) && (
                <ul className="space-y-0.5">
                  {filteredItems.map((item) => {
                    const isActive = item.end
                      ? pathname === item.to
                      : pathname.startsWith(item.to);

                    return (
                      <li key={item.to}>
                        <Link
                          href={item.to}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          } ${collapsed ? "justify-center" : ""}`}
                          title={collapsed ? item.label : undefined}
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
        <div className="pt-2 mt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => void handleDeploy()}
            disabled={deploySecondsLeft > 0 || deploying}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${collapsed ? "justify-center" : ""} ${
              deploySecondsLeft > 0 || deploying
                ? "text-slate-400 cursor-not-allowed bg-slate-50"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
            title={
              deploying
                ? "Deploying…"
                : deploySecondsLeft > 0
                  ? `Next deploy in ${deploySecondsLeft}s`
                  : "Deploy"
            }
          >
            <Rocket className="h-4 w-4 shrink-0" />
            {!collapsed && (
              <span className="truncate">
                {deploying
                  ? "Deploying…"
                  : deploySecondsLeft > 0
                    ? `Deploy (${Math.floor(deploySecondsLeft / 60)}:${String(deploySecondsLeft % 60).padStart(2, "0")})`
                    : "Deploy"}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="border-t border-slate-100 p-2 shrink-0">
        <div className={`flex items-center gap-2.5 px-2 py-2 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            {user?.avatar}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-900 truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-500 capitalize">{user?.role}</p>
            </div>
          )}
          <button type="button" onClick={logout} className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors" title="Sign out">
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
