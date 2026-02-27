import { NextResponse } from "next/server";

/**
 * Returns a version string that changes on each deploy.
 * Used by the hub PWA to detect when a new version is available.
 */
export async function GET() {
  const version =
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ||
    process.env.BUILD_ID ||
    process.env.NEXT_BUILD_ID ||
    "dev";
  return NextResponse.json({ version });
}
