import { NextResponse } from "next/server";
import { LENDERS_DATABASE } from "@/app/data/lenders";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    success: true,
    source: "static_seed",
    lenders: LENDERS_DATABASE,
    lastUpdated: new Date().toISOString(),
  });
}
