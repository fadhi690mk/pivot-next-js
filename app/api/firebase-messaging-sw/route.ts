/**
 * Serves the Firebase Messaging service worker with config injected from env.
 * Rewrite in next.config maps /firebase-messaging-sw.js to this route.
 */
import { NextResponse } from "next/server";

const FIREBASE_SW_SCRIPT = `
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-messaging-compat.js');

var config = __FIREBASE_CONFIG__;
if (config && config.apiKey) {
  firebase.initializeApp(config);
  var messaging = firebase.messaging();
  messaging.onBackgroundMessage(function(payload) {
    var title = payload.notification && payload.notification.title ? payload.notification.title : 'New lead';
    var body = payload.notification && payload.notification.body ? payload.notification.body : (payload.data && payload.data.body) || '';
    var data = payload.data || {};
    if (typeof self.navigator !== 'undefined' && typeof self.navigator.setAppBadge === 'function') {
      try { self.navigator.setAppBadge(1); } catch (e) {}
    }
    return self.registration.showNotification(title, {
      body: body,
      icon: '/assets/logo.png',
      tag: data.leadId ? 'lead-' + data.leadId : 'lead',
      data: data
    });
  });
}
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  var data = event.notification.data || {};
  if (typeof self.navigator !== 'undefined' && typeof self.navigator.clearAppBadge === 'function') {
    try { self.navigator.clearAppBadge(); } catch (e) {}
  }
  if (data.leadId) {
    var url = self.location.origin + '/hub/leads/' + data.leadId;
    event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (var i = 0; i < clientList.length; i++) {
        if (clientList[i].url.indexOf('/hub') !== -1 && 'focus' in clientList[i]) {
          clientList[i].navigate(url);
          return clientList[i].focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(url);
    }));
  }
});
`;

export async function GET() {
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "",
  };
  const script = FIREBASE_SW_SCRIPT.replace(
    "__FIREBASE_CONFIG__",
    JSON.stringify(config)
  );
  return new NextResponse(script, {
    headers: {
      "Content-Type": "application/javascript",
      "Service-Worker-Allowed": "/",
    },
  });
}
