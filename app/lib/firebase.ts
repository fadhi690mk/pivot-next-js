/**
 * Firebase client for analytics and FCM (hub push notifications).
 * Uses env: NEXT_PUBLIC_FIREBASE_* and NEXT_PUBLIC_FIREBASE_VAPID_KEY.
 * Only initializes when required keys are present.
 */

import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";
import { getMessaging, getToken, onMessage, type Messaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

function hasFirebaseConfig(): boolean {
  return !!(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
  );
}

let app: FirebaseApp | null = null;
let analytics: Analytics | null = null;
let messaging: Messaging | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (typeof window === "undefined") return null;
  if (!hasFirebaseConfig()) return null;
  if (app) return app;
  if (getApps().length > 0) {
    app = getApps()[0] as FirebaseApp;
    return app;
  }
  app = initializeApp(firebaseConfig);
  return app;
}

export function getFirebaseAnalytics(): Analytics | null {
  const a = getFirebaseApp();
  if (!a) return null;
  if (analytics) return analytics;
  try {
    analytics = getAnalytics(a);
    return analytics;
  } catch {
    return null;
  }
}

/** FCM topic hub clients subscribe to for new-lead notifications */
export const FCM_TOPIC_LEADS = "hub_leads";

/**
 * Get FCM messaging instance (browser only). Requires firebase-messaging-sw.js at /firebase-messaging-sw.js
 */
export function getFirebaseMessaging(): Messaging | null {
  const a = getFirebaseApp();
  if (!a || typeof window === "undefined") return null;
  if (messaging) return messaging;
  try {
    messaging = getMessaging(a);
    return messaging;
  } catch {
    return null;
  }
}

/**
 * Request notification permission and return FCM token. Call from hub when user is authenticated.
 * VAPID key: Firebase Console > Project Settings > Cloud Messaging > Web Push certificates.
 */
export async function getFCMToken(): Promise<string | null> {
  const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
  if (!vapidKey?.trim()) {
    if (typeof console !== "undefined") console.warn("[FCM] No NEXT_PUBLIC_FIREBASE_VAPID_KEY in env");
    return null;
  }
  const m = getFirebaseMessaging();
  if (!m) {
    if (typeof console !== "undefined") console.warn("[FCM] getFirebaseMessaging() returned null");
    return null;
  }
  try {
    const reg = await getServiceWorkerRegistration();
    if (!reg) {
      if (typeof console !== "undefined") console.warn("[FCM] Service worker registration failed");
      return null;
    }
    const token = await getToken(m, {
      vapidKey,
      serviceWorkerRegistration: reg,
    });
    return token || null;
  } catch (err) {
    if (typeof console !== "undefined") console.warn("[FCM] getToken failed:", err);
    return null;
  }
}

async function getServiceWorkerRegistration(): Promise<ServiceWorkerRegistration | undefined> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return undefined;
  try {
    let reg = await navigator.serviceWorker.getRegistration("/firebase-messaging-sw.js");
    if (reg) return reg;
    reg = await navigator.serviceWorker.register("/firebase-messaging-sw.js", { scope: "/" });
    return reg;
  } catch (err) {
    if (typeof console !== "undefined") console.warn("[FCM] Service worker error:", err);
    return undefined;
  }
}

/**
 * Subscribe to foreground FCM messages (e.g. new lead). Call with a callback that shows a toast or in-app notification.
 */
export function onForegroundMessage(callback: (payload: { title?: string; body?: string; [k: string]: unknown }) => void): (() => void) | null {
  const m = getFirebaseMessaging();
  if (!m) return null;
  try {
    return onMessage(m, (payload) => {
      const data = payload.data as Record<string, unknown> | undefined;
      const notification = payload.notification;
      callback({
        title: notification?.title ?? (data?.title as string),
        body: notification?.body ?? (data?.body as string),
        ...data,
      });
    });
  } catch {
    return null;
  }
}
