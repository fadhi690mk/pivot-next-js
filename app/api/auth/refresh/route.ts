import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getApiUrl } from "@/lib/api";

export async function POST() {
  const cookieStore = await cookies();
  const refresh = cookieStore.get("hub_refresh")?.value;
  if (!refresh) {
    return NextResponse.json({ detail: "No refresh token" }, { status: 401 });
  }
  try {
    const res = await fetch(getApiUrl("/api/auth/auth/token/refresh/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return NextResponse.json(data, { status: res.status });
    const { access } = data as { access?: string };
    if (!access) return NextResponse.json({ detail: "No access in response" }, { status: 502 });
    return NextResponse.json({ access });
  } catch {
    return NextResponse.json({ detail: "Server error" }, { status: 500 });
  }
}
