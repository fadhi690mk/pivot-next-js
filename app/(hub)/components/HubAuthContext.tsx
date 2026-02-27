"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { setAccessToken, clearAccessToken, hubFetch, getAccessToken } from "@/lib/api";

export interface HubMenuItem {
  to: string;
  label: string;
}

export interface HubUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
}

interface HubAuthContextType {
  user: HubUser | null;
  menu: HubMenuItem[];
  permissions: string[];
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
}

const HUB_MENU_KEY = "hub_menu";
const HUB_PERMISSIONS_KEY = "hub_permissions";

const HubAuthContext = createContext<HubAuthContextType | null>(null);

export function HubAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<HubUser | null>(null);
  const [menu, setMenu] = useState<HubMenuItem[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);

  const refreshMe = useCallback(async () => {
    try {
      const data = await hubFetch<{
        id: string;
        name?: string;
        email?: string;
        avatar?: string;
        role?: string | { name?: string };
        menu?: HubMenuItem[];
        permissions?: string[];
      }>("/api/auth/auth/me/");
      const roleObj = data.role as string | { name?: string } | undefined;
      const normalized: HubUser = {
        id: data.id,
        name: data.name ?? "",
        email: data.email ?? "",
        avatar: data.avatar ?? "",
        role: typeof roleObj === "object" && roleObj?.name ? roleObj.name : (typeof roleObj === "string" ? roleObj : "—"),
      };
      setUser(normalized);
      setMenu(data.menu ?? []);
      setPermissions(data.permissions ?? []);
      if (typeof window !== "undefined") {
        localStorage.setItem("hub_user", JSON.stringify(normalized));
        localStorage.setItem(HUB_MENU_KEY, JSON.stringify(data.menu ?? []));
        localStorage.setItem(HUB_PERMISSIONS_KEY, JSON.stringify(data.permissions ?? []));
      }
    } catch {
      setUser(null);
      setMenu([]);
      setPermissions([]);
      if (typeof window !== "undefined") {
        localStorage.removeItem("hub_user");
        localStorage.removeItem(HUB_MENU_KEY);
        localStorage.removeItem(HUB_PERMISSIONS_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedUser = localStorage.getItem("hub_user");
    const storedMenu = localStorage.getItem(HUB_MENU_KEY);
    const storedPerms = localStorage.getItem(HUB_PERMISSIONS_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
        setMenu(storedMenu ? JSON.parse(storedMenu) : []);
        setPermissions(storedPerms ? JSON.parse(storedPerms) : []);
      } catch {
        localStorage.removeItem("hub_user");
        localStorage.removeItem(HUB_MENU_KEY);
        localStorage.removeItem(HUB_PERMISSIONS_KEY);
      }
    }
  }, []);

  // Restore session from refresh token when app reopens (e.g. PWA) and we have no access token
  useEffect(() => {
    if (typeof window === "undefined" || !window.location.pathname.startsWith("/hub")) return;
    const token = getAccessToken();
    if (token) return; // Already have token
    const storedUser = localStorage.getItem("hub_user");
    if (!storedUser) return; // Never logged in
    fetch("/api/auth/refresh", { method: "POST", credentials: "include" })
      .then((res) => res.json())
      .then((data: { access?: string }) => {
        if (data.access) {
          setAccessToken(data.access);
          refreshMe();
        }
      })
      .catch(() => {});
  }, [refreshMe]);

  const login = useCallback(async (email: string, password: string) => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/api/auth`
        : "/api/auth";
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return false;
    const { access, user: userData, menu: menuData, permissions: permData } = data as {
      access?: string;
      user?: HubUser;
      menu?: HubMenuItem[];
      permissions?: string[];
    };
    if (!access || !userData) return false;
    setAccessToken(access);
    const roleObj = userData.role as string | { name?: string } | undefined;
    const normalized: HubUser = {
      ...userData,
      role: typeof roleObj === "object" && roleObj?.name ? roleObj.name : (typeof roleObj === "string" ? roleObj : "—"),
    };
    setUser(normalized);
    setMenu(menuData ?? []);
    setPermissions(permData ?? []);
    if (typeof window !== "undefined") {
      localStorage.setItem("hub_user", JSON.stringify(normalized));
      localStorage.setItem(HUB_MENU_KEY, JSON.stringify(menuData ?? []));
      localStorage.setItem(HUB_PERMISSIONS_KEY, JSON.stringify(permData ?? []));
    }
    return true;
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    clearAccessToken();
    setUser(null);
    setMenu([]);
    setPermissions([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("hub_user");
      localStorage.removeItem(HUB_MENU_KEY);
      localStorage.removeItem(HUB_PERMISSIONS_KEY);
    }
  }, []);

  return (
    <HubAuthContext.Provider value={{ user, menu, permissions, isAuthenticated: !!user, login, logout, refreshMe }}>
      {children}
    </HubAuthContext.Provider>
  );
}

export function useHubAuth() {
  const ctx = useContext(HubAuthContext);
  if (!ctx) throw new Error("useHubAuth must be used within HubAuthProvider");
  return ctx;
}
