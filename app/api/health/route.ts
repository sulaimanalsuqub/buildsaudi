import { NextResponse } from "next/server";
import { isLeadBuildConfigured } from "@/lib/lead-build";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "buildsaudi",
    timestamp: new Date().toISOString(),
    env: {
      lead_build: isLeadBuildConfigured() ? "SET" : "MISSING",
      resend: process.env.RESEND_API_KEY ? "SET" : "MISSING",
      admin_email: process.env.ADMIN_EMAIL ? "SET" : "MISSING",
    },
  });
}
