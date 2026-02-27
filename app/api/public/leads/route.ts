import { NextRequest, NextResponse } from "next/server";

const DJANGO_API = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "http://localhost:8000";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const res = await fetch(`${DJANGO_API}/api/public/leads/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return NextResponse.json(data, { status: res.status });
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ detail: "Server error" }, { status: 500 });
  }
}
