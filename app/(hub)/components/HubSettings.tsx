"use client";

import { useState } from "react";
import { useHubAuth } from "./HubAuthContext";
import { User, Bell, Globe, Loader2 } from "lucide-react";
import Link from "next/link";

export default function HubSettings() {
  const { user } = useHubAuth();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Manage your account and preferences</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-3 mb-4">
          <User className="h-4 w-4 text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-900">Profile</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Name</label>
            <input type="text" defaultValue={user?.name} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
            <input type="email" defaultValue={user?.email} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-400" disabled />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Role</label>
            <input type="text" defaultValue={user?.role} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-400 capitalize" disabled />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="h-4 w-4 text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-900">Notifications</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: "New lead alerts", desc: "Get notified when a new lead comes in", defaultChecked: true },
            { label: "Lead status changes", desc: "Notifications when leads move stages", defaultChecked: true },
            { label: "Daily summary email", desc: "Receive a daily digest", defaultChecked: false },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-slate-700">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked={item.defaultChecked} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="h-4 w-4 text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-900">Website</h2>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <span className="text-slate-600">Public website</span>
            <Link href="/" target="_blank" className="text-blue-600 hover:underline text-xs">Open</Link>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <span className="text-slate-600">Blog</span>
            <Link href="/blog" target="_blank" className="text-blue-600 hover:underline text-xs">Open</Link>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-slate-600">Calculator</span>
            <Link href="/calculator" target="_blank" className="text-blue-600 hover:underline text-xs">Open</Link>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={handleSave} disabled={saving} className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
