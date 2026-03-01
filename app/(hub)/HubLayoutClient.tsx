"use client";

import { useEffect, useState, useRef } from "react";
import { HubAuthProvider, useHubAuth } from "./components/HubAuthContext";
import HubLogin from "./components/HubLogin";
import { HubSidebar } from "./components/HubSidebar";
import { HubFCMNotifications } from "./components/HubFCMNotifications";
import { Toaster } from "../components/ui/sonner";

const HUB_VERSION_KEY = "hub_app_version";
const VERSION_CHECK_MS = 60 * 1000; // 1 minute

function usePwaVersionCheck() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const knownVersion = useRef<string | null>(null);

  const dismissAndReload = async () => {
    try {
      const res = await fetch("/api/hub/version", { cache: "no-store" });
      const data = (await res.json()) as { version?: string };
      const v = data.version ?? "";
      if (typeof window !== "undefined" && v) {
        try {
          localStorage.setItem(HUB_VERSION_KEY, v);
        } catch {}
      }
    } catch {
      // ignore
    }
    window.location.href = window.location.pathname + window.location.search + window.location.hash;
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(HUB_VERSION_KEY);
        if (stored) knownVersion.current = stored;
      } catch {}
    }
    const check = async () => {
      try {
        const res = await fetch("/api/hub/version", { cache: "no-store" });
        const data = (await res.json()) as { version?: string };
        const v = data.version ?? "";
        if (knownVersion.current === null) {
          knownVersion.current = v;
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(HUB_VERSION_KEY, v);
            } catch {}
          }
          return;
        }
        if (v && v !== knownVersion.current) {
          setUpdateAvailable(true);
        }
      } catch {
        // ignore
      }
    };

    check();
    const interval = setInterval(check, VERSION_CHECK_MS);
    const onFocus = () => check();
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") check();
    });
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  return [updateAvailable, dismissAndReload] as const;
}

function HubShell({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, refreshMe } = useHubAuth();
  const [updateAvailable, dismissAndReload] = usePwaVersionCheck();

  useEffect(() => {
    if (isAuthenticated) refreshMe();
  }, [isAuthenticated, refreshMe]);

  // Clear app icon badge when user opens the hub (PWA / installed app)
  useEffect(() => {
    if (typeof navigator !== "undefined" && typeof (navigator as { clearAppBadge?: () => void }).clearAppBadge === "function") {
      try {
        (navigator as { clearAppBadge: () => void }).clearAppBadge();
      } catch {}
    }
  }, [isAuthenticated]);

  return (
    <div className="hub-form-area flex min-h-screen bg-slate-50">
      {updateAvailable && (
        <div className="fixed top-0 left-0 right-0 z-[200] bg-slate-900 text-white px-4 py-2 flex items-center justify-center gap-3 text-sm">
          <span>New version available.</span>
          <button
            type="button"
            onClick={() => void dismissAndReload()}
            className="px-3 py-1 rounded bg-white text-slate-900 font-medium hover:bg-slate-100"
          >
            Reload
          </button>
        </div>
      )}
      {!isAuthenticated ? (
        <div className="flex-1 flex items-center justify-center w-full">
          <HubLogin />
        </div>
      ) : (
        <>
          <HubFCMNotifications />
          <HubSidebar />
          <main className="flex-1 overflow-auto">{children}</main>
          <Toaster />
        </>
      )}
    </div>
  );
}

export default function HubLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <HubAuthProvider>
      <HubShell>{children}</HubShell>
    </HubAuthProvider>
  );
}
