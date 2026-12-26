
import { NextResponse } from "next/server";
import type { HealthCheckResponse } from "@/types";

export async function GET() {
  const body: HealthCheckResponse = {
    status: "ok",
    service: "cloudwise",
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    timestamp: new Date().toISOString(),
    roll_no: "2500320100831",
    problem: "Problem 2: CloudWise",
    commit: process.env.VERCEL_GIT_COMMIT_SHA || "local",
  };

  return NextResponse.json(body, { status: 200 });
}
