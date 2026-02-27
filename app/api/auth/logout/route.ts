import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getApiUrl } from "@/lib/api";

export async function POST() {
  const cookieStore = await cookies();
  const refresh = cookieStore.get("hub_refresh")?.value;
  if (refresh) {
    try {
      await fetch(getApiUrl("/api/auth/auth/logout/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      });
    } catch {
      // ignore
    }
  }
  cookieStore.delete("hub_refresh");
  return new NextResponse(null, { status: 205 });
}
