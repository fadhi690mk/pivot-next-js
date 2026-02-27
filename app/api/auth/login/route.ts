import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const DJANGO_API = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "http://localhost:8000";

export function GET() {
  return NextResponse.json({ detail: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: { Allow: "POST, OPTIONS" } });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json({ detail: "Email and password required" }, { status: 400 });
    }
    const res = await fetch(`${DJANGO_API}/api/auth/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }
    const { access, refresh, user } = data as { access?: string; refresh?: string; user?: unknown };
    if (!access || !refresh) {
      return NextResponse.json({ detail: "Invalid response from backend" }, { status: 502 });
    }
    const cookieStore = await cookies();
    cookieStore.set("hub_refresh", refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return NextResponse.json({ access, user });
  } catch (e) {
    return NextResponse.json({ detail: "Server error" }, { status: 500 });
  }
}
