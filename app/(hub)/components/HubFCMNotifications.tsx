"use client";

import { useEffect, useRef } from "react";
import { getFCMToken, onForegroundMessage } from "@/lib/firebase";
import { hubFetch } from "@/lib/api";
import { toast } from "../../components/ui/sonner";

/**
 * When the hub user is authenticated, request notification permission,
 * get FCM token, register it with the backend (subscribe to hub_leads topic),
 * and show foreground new-lead toasts.
 */
export function HubFCMNotifications() {
  const registered = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
    if (!vapidKey?.trim()) {
      console.warn("[FCM] NEXT_PUBLIC_FIREBASE_VAPID_KEY not set in .env.local - notifications disabled.");
      return;
    }

    let unsubscribe: (() => void) | null = null;

    const setup = async () => {
      try {
        const token = await getFCMToken();
        if (token && !registered.current) {
          const registerUrl = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001"}/api/auth/auth/register-fcm/`;
          console.log("[FCM] Got token, registering with backend:", registerUrl);
          await hubFetch("/api/auth/auth/register-fcm/", {
            method: "POST",
            body: JSON.stringify({ token }),
          });
          registered.current = true;
          console.log("[FCM] Token registered (204). You will get new-lead notifications.");
        } else if (!token) {
          console.warn("[FCM] No token: check browser console for [FCM] warnings above.");
        }

        unsubscribe = onForegroundMessage((payload) => {
          const title = payload.title ?? "New lead";
          const body = payload.body ?? "";
          const leadId = payload.leadId as string | undefined;
          if (typeof navigator !== "undefined" && "setAppBadge" in navigator && typeof (navigator as { setAppBadge: (n: number) => void }).setAppBadge === "function") {
            try { (navigator as { setAppBadge: (n: number) => void }).setAppBadge(1); } catch {}
          }
          if (leadId) {
            toast.success(title, {
              description: body,
              action: {
                label: "View",
                onClick: () => window.open(`/hub/leads/${leadId}`, "_blank"),
              },
            });
          } else {
            toast.success(title, { description: body });
          }
        });
      } catch (err) {
        console.warn("[FCM] Setup failed:", err);
      }
    };

    setup();
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return null;
}
