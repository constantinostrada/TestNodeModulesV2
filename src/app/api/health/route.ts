import { NextResponse } from "next/server";

/**
 * GET /api/health
 *
 * Simple liveness probe — returns 200 with uptime and timestamp.
 * Extend with dependency checks (DB ping, etc.) for a readiness probe.
 */
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    },
    { status: 200 },
  );
}
